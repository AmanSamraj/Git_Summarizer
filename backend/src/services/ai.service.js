
import {
  aiConfig,
  checkAIConfiguration,
} from "../config/ai.config.js";

const summarySchema = {
  type: "OBJECT",
  properties: {
    summary: {
      type: "STRING",
      description: "A clear explanation of the commit.",
    },
    changes: {
      type: "ARRAY",
      items: { type: "STRING" },
    },
    category: {
      type: "STRING",
      description: "Feature, Fix, Refactor, Documentation, Test, or Other.",
    },
    impact: {
      type: "STRING",
      description: "The effect of these changes on the project.",
    },
    risks: {
      type: "ARRAY",
      items: { type: "STRING" },
    },
  },
  required: ["summary", "changes", "category", "impact", "risks"],
};

const projectSchema = {
  type: "OBJECT",
  properties: {
    summary: { type: "STRING" },
    purpose: { type: "STRING" },
    keyFeatures: {
      type: "ARRAY",
      items: { type: "STRING" },
    },
    technologies: {
      type: "ARRAY",
      items: { type: "STRING" },
    },
    architecture: { type: "STRING" },
    recommendations: {
      type: "ARRAY",
      items: { type: "STRING" },
    },
  },
  required: [
    "summary",
    "purpose",
    "keyFeatures",
    "technologies",
    "architecture",
    "recommendations",
  ],
};

const commitBatchSchema = {
  type: "OBJECT",
  properties: {
    summary: { type: "STRING" },
    totalCommits: { type: "INTEGER" },
    majorChanges: {
      type: "ARRAY",
      items: { type: "STRING" },
    },
    categories: {
      type: "ARRAY",
      items: { type: "STRING" },
    },
    impact: { type: "STRING" },
  },
  required: [
    "summary",
    "totalCommits",
    "majorChanges",
    "categories",
    "impact",
  ],
};

const releaseNotesSchema = {
  type: "OBJECT",
  properties: {
    title: { type: "STRING" },
    summary: { type: "STRING" },
    highlights: {
      type: "ARRAY",
      items: { type: "STRING" },
    },
    fixes: {
      type: "ARRAY",
      items: { type: "STRING" },
    },
    improvements: {
      type: "ARRAY",
      items: { type: "STRING" },
    },
    breakingChanges: {
      type: "ARRAY",
      items: { type: "STRING" },
    },
  },
  required: [
    "title",
    "summary",
    "highlights",
    "fixes",
    "improvements",
    "breakingChanges",
  ],
};

async function generateJSON(prompt, schema) {
  checkAIConfiguration();

  const response = await fetch(aiConfig.apiUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-goog-api-key": aiConfig.apiKey,
    },
    body: JSON.stringify({
      contents: [
        {
          role: "user",
          parts: [{ text: prompt }],
        },
      ],
      generationConfig: {
        responseMimeType: "application/json",
        responseSchema: schema,
        temperature: 0.3,
        maxOutputTokens: 4096,
      },
    }),
  });

  const result = await response.json().catch(() => ({}));

  if (!response.ok) {
    const message =
      result.error?.message ||
      "Gemini could not generate a response.";

    if (response.status === 429) {
      throw new Error(
        "Gemini free-tier limit reached. Please wait and try again later."
      );
    }

    if (response.status === 401 || response.status === 403) {
      throw new Error(
        "Gemini API key is invalid or does not have permission."
      );
    }

    if (response.status === 404) {
      throw new Error(
        "The configured Gemini model was not found. Check GEMINI_MODEL."
      );
    }

    throw new Error(`Gemini API error: ${message}`);
  }

  const text =
    result.candidates?.[0]?.content?.parts
      ?.map((part) => part.text || "")
      .join("") || "";

  if (!text) {
    throw new Error("Gemini returned an empty response.");
  }

  try {
    return JSON.parse(text);
  } catch {
    throw new Error(
      "Gemini returned an invalid JSON response. Please try again."
    );
  }
}

export async function generateCommitSummary(commit) {
  const prompt = `
You are an experienced software engineer reviewing a Git commit.

Analyze the following commit information.

COMMIT MESSAGE:
${commit.message || "Not provided"}

AUTHOR:
${commit.author_name || "Unknown"}

DATE:
${commit.date || "Not provided"}

CHANGED FILES:
${JSON.stringify(commit.files || [], null, 2)}

CODE DIFF:
${JSON.stringify(commit.diff || [], null, 2)}

ADDITIONS:
${commit.additions ?? 0}

DELETIONS:
${commit.deletions ?? 0}

Return a clear and accurate analysis.

Rules:
1. Explain what the commit actually changes.
2. Do not invent functionality that is not supported by the supplied information.
3. List the important changes in simple language.
4. Explain the likely project impact.
5. Mention genuine risks or write an empty risks array if none are evident.
6. Choose a suitable category.
7. Keep the response useful to developers.
`;

  return generateJSON(prompt, summarySchema);
}

export async function generateProjectSummary(repository, readme) {
  const prompt = `
You are a senior software engineer analyzing a GitHub project.

REPOSITORY INFORMATION:
${JSON.stringify(repository, null, 2)}

README CONTENT:
${readme || "No README file was available."}

Analyze this project.

Return:
- A clear project summary.
- The project's purpose.
- Its main features.
- Technologies that can actually be identified.
- A high-level architecture explanation, only where supported.
- Practical recommendations.

Do not invent technologies, features, or architecture.
If information is missing, clearly state that it is unavailable.
`;

  return generateJSON(prompt, projectSchema);
}

export async function generateMultipleCommitSummary(commits) {
  const prompt = `
You are a software engineer preparing a development activity summary.

Analyze these commits:

${JSON.stringify(commits, null, 2)}

Provide:
- A combined summary of the development work.
- The number of commits analyzed.
- The major changes.
- The categories of work.
- The overall project impact.

Do not invent changes or assume that every commit is a separate feature.
`;

  return generateJSON(prompt, commitBatchSchema);
}

export async function generateReleaseNotes(commits, version) {
  const prompt = `
You are preparing software release notes for a development team.

VERSION:
${version || "Latest release"}

COMMITS:
${JSON.stringify(commits, null, 2)}

Create readable release notes.

Separate:
- Major features and highlights.
- Bug fixes.
- Improvements and refactoring.
- Breaking changes.

Do not invent breaking changes.
If a category has no supported changes, return an empty array.
Use clear language that developers and users can understand.
`;

  return generateJSON(prompt, releaseNotesSchema);
}
