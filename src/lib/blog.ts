import fs from "fs";
import path from "path";
import matter from "gray-matter";

const blogDirectory = path.join(process.cwd(), "content/blog");

export interface BlogPost {
    slug: string;
    title: string;
    date: string;
    description: string;
    tags: string[];
    content: string;
    category: string;
}

function getFilesRecursively(dir: string): string[] {
    const files = fs.readdirSync(dir);
    let allFiles: string[] = [];

    for (const file of files) {
        const fullPath = path.join(dir, file);
        if (fs.statSync(fullPath).isDirectory()) {
            allFiles = [...allFiles, ...getFilesRecursively(fullPath)];
        } else if (file.endsWith(".md")) {
            allFiles.push(fullPath);
        }
    }

    return allFiles;
}

export function getAllPosts(): BlogPost[] {
    if (!fs.existsSync(blogDirectory)) {
        return [];
    }

    const filePaths = getFilesRecursively(blogDirectory);
    const allPostsData = filePaths.map((filePath) => {
        const relativePath = path.relative(blogDirectory, filePath);
        const slug = path.basename(filePath, ".md");

        // Extract category from directory name, default to "Uncategorized"
        const dirName = path.dirname(relativePath);
        const categoryName = dirName === "." ? "Uncategorized" : dirName.replace(/-/g, " ");
        const category = categoryName.charAt(0).toUpperCase() + categoryName.slice(1);

        const fileContents = fs.readFileSync(filePath, "utf8");
        const { data, content } = matter(fileContents);

        return {
            slug,
            title: data.title || "Untitled",
            date: data.date || "2000-01-01",
            description: data.description || "",
            tags: data.tags || [],
            content,
            category,
        } as BlogPost;
    });

    // Sort posts by date
    return allPostsData.sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getPostBySlug(slug: string): BlogPost | null {
    try {
        const allPosts = getAllPosts();
        return allPosts.find(post => post.slug === slug) || null;
    } catch (error) {
        return null;
    }
}
