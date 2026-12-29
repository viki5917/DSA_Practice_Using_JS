import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const README_PATH = path.join(ROOT, "README.md");

const IGNORE_NAMES = new Set([
    ".git",
    ".github",
    "node_modules",
    "Scripts",
    ".DS_Store",
]);

// Optional ordering for known topics/difficulties; everything else sorts alphabetically.
const PREFERRED_ORDER = [
    "Binary-Search",
    "Basics",
    "Easy",
    "Medium",
    "Intermediate",
    "Hard",
];

const PROBLEM_FILES = [
    ["solution.js", "Solution"],
    ["test.js", "Tests"],
    ["README.md", "Notes"],
];

function listDirs(dirPath) {
    return fs
        .readdirSync(dirPath, { withFileTypes: true })
        .filter((entry) => entry.isDirectory() && !IGNORE_NAMES.has(entry.name))
        .map((entry) => entry.name)
        .sort((a, b) => a.localeCompare(b, undefined, { sensitivity: "base" }));
}

function orderDirs(dirs) {
    const rank = new Map(PREFERRED_ORDER.map((name, i) => [name.toLowerCase(), i]));
    return [...dirs].sort((a, b) => {
        const ra = rank.has(a.toLowerCase()) ? rank.get(a.toLowerCase()) : Number.MAX_SAFE_INTEGER;
        const rb = rank.has(b.toLowerCase()) ? rank.get(b.toLowerCase()) : Number.MAX_SAFE_INTEGER;
        if (ra !== rb) return ra - rb;
        return a.localeCompare(b, undefined, { sensitivity: "base" });
    });
}

function encodeRelPath(relParts) {
    return "./" + relParts.map((part) => encodeURIComponent(part)).join("/");
}

function isProblemFolder(dirPath) {
    return PROBLEM_FILES.some(([fileName]) => fs.existsSync(path.join(dirPath, fileName)));
}

function formatProblemLine(name, relParts, dirPath) {
    const baseHref = encodeRelPath(relParts);
    const links = [`[Folder](${baseHref})`];

    for (const [fileName, label] of PROBLEM_FILES) {
        if (fs.existsSync(path.join(dirPath, fileName))) {
            links.push(`[${label}](${baseHref}/${encodeURIComponent(fileName)})`);
        }
    }

    return `  - **${name}** — ${links.join(" | ")}`;
}

function walkNavigation(dirPath, relParts, depth, lines) {
    const subDirs = orderDirs(listDirs(dirPath));
    if (subDirs.length === 0) return;

    const groupDirs = [];
    const problemDirs = [];

    for (const name of subDirs) {
        const fullPath = path.join(dirPath, name);
        if (isProblemFolder(fullPath)) {
            problemDirs.push({ name, fullPath, relParts: [...relParts, name] });
        } else {
            groupDirs.push({ name, fullPath, relParts: [...relParts, name] });
        }
    }

    if (problemDirs.length > 0) {
        for (const item of problemDirs) {
            lines.push(formatProblemLine(item.name, item.relParts, item.fullPath));
        }
        lines.push("");
    }

    for (const group of groupDirs) {
        const childSubDirs = listDirs(group.fullPath);
        const hasAnyNestedContent = childSubDirs.length > 0;

        if (depth === 0) {
            lines.push(`### ${group.name}`, "");
        } else if (depth === 1) {
            lines.push(`#### ${group.name}`, "");
        } else {
            const indent = "  ".repeat(Math.max(0, depth - 2));
            lines.push(`${indent}- **${group.name}**`);
        }

        if (hasAnyNestedContent) {
            walkNavigation(group.fullPath, group.relParts, depth + 1, lines);
        }
    }
}

function buildNavigation(rootDir) {
    const lines = ["## 🧭 Problem Navigation", ""];
    walkNavigation(rootDir, [], 0, lines);
    return lines.join("\n").replace(/\n{3,}/g, "\n\n").trimEnd();
}

function buildTreeLines(dirPath, prefix = "") {
    const entries = orderDirs(listDirs(dirPath));
    const output = [];

    entries.forEach((name, idx) => {
        const isLast = idx === entries.length - 1;
        const connector = isLast ? "└── " : "├── ";
        output.push(`${prefix}${connector}${name}/`);

        const childPath = path.join(dirPath, name);
        const childPrefix = prefix + (isLast ? "    " : "│   ");
        output.push(...buildTreeLines(childPath, childPrefix));
    });

    return output;
}

function buildFolderStructure(rootDir) {
    const topDirs = orderDirs(listDirs(rootDir));
    const lines = ["## Folder Structure", "", "```text"];

    topDirs.forEach((topName, idx) => {
        const isLastTop = idx === topDirs.length - 1;
        const topConnector = isLastTop ? "└── " : "├── ";
        lines.push(`${topConnector}${topName}/`);

        const childPrefix = isLastTop ? "    " : "│   ";
        lines.push(...buildTreeLines(path.join(rootDir, topName), childPrefix));
    });

    lines.push("```");
    return lines.join("\n");
}

function updateReadme() {
    const header = [
        "# DSA",
        "",
        "Practicing Data Structures and Algorithms in JavaScript",
        "",
    ].join("\n");

    const nav = buildNavigation(ROOT);
    const structure = buildFolderStructure(ROOT);
    const nextContent = `${header}${nav}\n\n${structure}\n`;

    fs.writeFileSync(README_PATH, nextContent, "utf8");
    console.log("Updated README.md");
}

updateReadme();