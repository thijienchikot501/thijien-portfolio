/**
 * Project records — routing-based showcase.
 *
 * Each project has:
 *   - id, title, year, categories
 *   - shortDescription, description, overview
 *   - problem, objectives, features, technologies, status
 *   - theme (for ProjectPreview), image, githubUrl, liveUrl
 *   - interactions (for card transcript cycling)
 *   - architecture (for modal Architecture tab)
 *   - code (for modal Code tab)
 *   - sampleOutput (for modal Sample Output tab)
 */

export const categoryLabels = {
  web: 'Web Development',
  data: 'Data Science',
  ai: 'Artificial Intelligence',
  education: 'Education Technology',
  platform: 'Platform',
};

export const projects = [
  {
    id: 'connect-uni',
    title: 'Connect-UNI',
    year: 2026,
    categories: ['web', 'platform'],
    shortDescription:
      'A student social and academic network — courses, clubs, study groups, and real conversations beyond the classroom.',
    description:
      'Connect-UNI is a student-focused social and academic network that connects learners across courses, clubs, and study groups.',
    overview:
      'Connect-UNI brings together courses, clubs, and study groups in one place. Students discover each other by shared interest, join discussions, and form study groups beyond the classroom.',
    problem:
      'Campus communities are fragmented across WhatsApp groups, noticeboards, and informal chats — no persistent discovery, no search, no shared context.',
    objectives: [
      'Centralise course-related discussion in one place.',
      'Support clubs and study groups as first-class entities.',
      'Enable search across content types.',
      'Keep the experience focused on academic context.',
    ],
    features: [
      'Course feeds and discussion',
      'Club discovery and updates',
      'Study group formation',
      'Searchable content across courses, clubs, groups',
      'User profiles with interest-based discovery',
    ],
    technologies: ['Laravel', 'React', 'MySQL', 'REST API'],
    status: 'Development project',
    theme: 'app-shell',
    image: '/images/connect.png',
    githubUrl: 'https://github.com/thijienchikot501/phone-data-bridge',
    liveUrl: null,
    interactions: {
      transcripts: [
        { tag: 'STUDY GROUP', body: 'Discrete Math — Tuesdays 6pm', icon: 'Users' },
        { tag: 'CLUB FEED', body: 'Robotics Club: open house Friday', icon: 'Users' },
        { tag: 'COURSE Q&A', body: 'Who has notes from CS204?', icon: 'FileText' },
      ],
    },
    architecture: {
      problem:
        'Campus communities are fragmented across WhatsApp groups, noticeboards, and informal chats — no single source of truth, no persistent discovery.',
      decision:
        'Built a Laravel + React monolith with a modular REST API. Courses, clubs, and study groups share a single content model with search across all three.',
      outcome:
        'A working platform where students discover each other by course, club, and interest — with searchable discussion threads.',
    },
    code: `<?php
// routes/api.php — Laravel example
Route::middleware('auth:sanctum')->group(function () {
    Route::get('/courses/{course}/posts', [PostController::class, 'index']);
    Route::post('/courses/{course}/posts', [PostController::class, 'store']);
});

// app/Http/Controllers/PostController.php
public function store(Request $request, Course $course)
{
    $data = $request->validate([
        'body' => 'required|string|max:2000',
    ]);

    $post = $course->posts()->create([
        'body' => $data['body'],
        'author_id' => $request->user()->id,
    ]);

    return response()->json($post, 201);
}`,
    sampleOutput: `{
  "id": 4218,
  "course_id": 87,
  "author": { "id": 12, "name": "Amina K." },
  "body": "Anyone want to form a study group for Discrete Math?",
  "replies_count": 3,
  "created_at": "2026-03-14T10:22:41Z"
}`,
  },
  {
    id: 'eduaccess-hub',
    title: 'EduAccess Hub / ZEST SDD',
    year: 2024,
    categories: ['web', 'education'],
    shortDescription:
      'An educational resource platform improving access to learning materials for students in remote areas of South Sudan.',
    description:
      'A web-based educational resource platform designed to improve access to learning materials for students in remote areas of South Sudan.',
    overview:
      'EduAccess Hub (also known as ZEST SDD) is an evolving web-based platform built to improve access to educational resources for students in remote areas of South Sudan.',
    problem:
      'Students in remote areas often face limited access to learning materials, past examination papers and structured study resources.',
    objectives: [
      'Centralise educational resources in one accessible platform.',
      'Provide access to past examination papers and learning notes.',
      'Organise resources by education level.',
      'Support both teachers and administrators with dedicated functionality.',
    ],
    features: [
      'Educational resource management',
      'Access to past examination papers',
      'Learning notes and handouts',
      'User authentication',
      'Education-level-based resource organisation',
      'Teacher and administrator functionality',
    ],
    technologies: ['PHP', 'MySQL', 'HTML', 'CSS', 'JavaScript'],
    status: 'Development project',
    theme: 'education',
    image: '/images/zest.png',
    githubUrl: 'https://github.com/thijienchikot501/Zest-SSD',
    liveUrl: null,
    interactions: {
      transcripts: [
        { tag: 'RAG ACTIVE', body: 'Lenz\'s Law — 3 syllabus citations', icon: 'Brain' },
        { tag: 'RESOURCES', body: 'Past papers — 42 files indexed', icon: 'FileText' },
        { tag: 'USERS', body: 'Teacher + Student views live', icon: 'Users' },
      ],
    },
    architecture: {
      problem:
        'Students in remote areas lacked reliable access to past papers, notes and structured learning resources.',
      decision:
        'Built a single-tenant PHP + MySQL platform with an auth-gated resource library, organised by education level. Teachers upload; students browse; admins moderate.',
      outcome:
        'A working platform where resources are searchable by level and category — with role-based access for teachers, students and admins.',
    },
    code: `<?php
// app/Http/Controllers/ResourceController.php
public function index(Request $request)
{
    $level = $request->query('level');
    $query = Resource::with('uploader:id,name')
        ->where('published', true);

    if ($level) {
        $query->where('education_level', $level);
    }

    return $query->latest()->paginate(24);
}`,
    sampleOutput: `{
  "resources": [
    { "id": 102, "title": "KCSE Physics 2023", "level": "Form 4", "type": "past_paper" },
    { "id": 103, "title": "Form 4 Trigonometry Notes", "level": "Form 4", "type": "notes" }
  ],
  "total": 42,
  "page": 1
}`,
  },
  {
    id: 'speedwing',
    title: 'Speedwing',
    year: 2025,
    categories: ['web'],
    shortDescription:
      'A web application exploring modern full-stack architecture with Laravel and React.',
    description:
      'A web application project developed using Laravel and React, exploring modern web application architecture and full-stack development.',
    overview:
      'Speedwing is a web application project that explores modern web architecture by combining a Laravel backend with a React frontend.',
    problem:
      'A personal development project aimed at practising full-stack web application architecture — a Laravel backend paired with a React frontend.',
    objectives: [
      'Explore a clean Laravel + React architecture.',
      'Practise full-stack development patterns.',
      'Apply SQLite for local development.',
    ],
    features: ['Laravel backend', 'React frontend', 'SQLite database'],
    technologies: ['Laravel', 'PHP', 'React', 'JavaScript', 'SQLite'],
    status: 'Development project',
    theme: 'app-shell',
    image: '/images/speed.png',
    githubUrl: 'https://github.com/thijienchikot501/speedwing',
    liveUrl: null,
    interactions: {
      transcripts: [
        { tag: 'API · 200', body: '24 routes active · 98.4% on-time', icon: 'CheckCircle2' },
        { tag: 'API · 429', body: 'Rate limit hit · retry in 2s', icon: 'AlertCircle' },
        { tag: 'API · 503', body: 'Upstream timeout · failover', icon: 'AlertTriangle' },
      ],
    },
    architecture: {
      problem:
        'A learning project to practise real-world full-stack architecture with a Laravel API and a React SPA.',
      decision:
        'Kept the frontend and backend in one repo. The Laravel API returns JSON; the React app renders it. SQLite for local dev.',
      outcome:
        'A working full-stack skeleton with authenticated API calls and a working React dashboard.',
    },
    code: `<?php
// routes/api.php
Route::middleware('auth:sanctum')->group(function () {
    Route::get('/routes', [RouteController::class, 'index']);
    Route::get('/routes/{route}/legs', [RouteController::class, 'legs']);
});

// app/Http/Controllers/RouteController.php
public function index(Request $request)
{
    return Route::with('driver:id,name')
        ->where('status', 'active')
        ->orderBy('created_at', 'desc')
        ->paginate(24);
}`,
    sampleOutput: `{
  "routes": [
    { "id": 8812, "origin": "NBO-HUB", "dest": "MSA-PORT", "driver": "James M.", "on_time_pct": 98.4 }
  ],
  "total": 24
}`,
  },
  {
    id: 'data-science-ml',
    title: 'Data Science & Machine Learning Projects',
    year: 2025,
    categories: ['data', 'ai'],
    shortDescription:
      'A collection of practical learning projects exploring data analysis and machine learning techniques in Python.',
    description:
      'A collection of practical learning projects exploring data analysis, exploratory data analysis, data visualization and machine learning techniques using Python.',
    overview:
      'A collection of practical learning projects focused on data analysis, exploratory data analysis, data visualization and machine learning.',
    problem:
      'Building a practical foundation in data science and machine learning by applying Python tools to real datasets.',
    objectives: [
      'Practise end-to-end data analysis workflows.',
      'Apply exploratory data analysis to real datasets.',
      'Build visualisations that communicate insights.',
      'Train and evaluate machine learning models.',
    ],
    features: [
      'Data cleaning',
      'Exploratory Data Analysis (EDA)',
      'Data visualization',
      'Statistical analysis',
      'Machine learning model training',
      'Model evaluation',
      'Predictive modelling',
    ],
    technologies: ['Python', 'NumPy', 'Pandas', 'Matplotlib', 'SciPy', 'Scikit-learn'],
    status: 'Learning & experimentation',
    theme: 'data-viz',
    image: null,
    githubUrl: 'https://github.com/thijienchikot501/Scientific-Computing',
    liveUrl: null,
    interactions: {
      transcripts: [
        { tag: 'MODEL FIT', body: 'OLS regression — R² = 0.918', icon: 'TrendingUp' },
        { tag: 'CLUSTERING', body: 'K-means — 4 clusters, silhouette 0.61', icon: 'Layers' },
        { tag: 'METRICS', body: 'Precision 0.87 · Recall 0.83', icon: 'BarChart3' },
      ],
    },
    architecture: {
      problem:
        'Needed a structured way to learn data science by working through end-to-end analysis and modelling pipelines.',
      decision:
        'Built a collection of small Jupyter notebooks, each targeting one skill: cleaning, EDA, visualisation, model training, evaluation.',
      outcome:
        'A set of working notebooks covering the complete data science workflow — from raw CSV to trained model.',
    },
    code: `import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
from sklearn.linear_model import LinearRegression
from sklearn.metrics import r2_score, mean_squared_error

# Load and clean
df = pd.read_csv("data.csv").dropna()

# Fit model
X = df[["feature_1", "feature_2"]]
y = df["target"]
model = LinearRegression().fit(X, y)

# Evaluate
pred = model.predict(X)
print(f"R²   = {r2_score(y, pred):.3f}")
print(f"RMSE = {np.sqrt(mean_squared_error(y, pred)):.3f}")`,
    sampleOutput: `{
  "model": "LinearRegression",
  "r2_score": 0.918,
  "rmse": 1.24,
  "n_samples": 480,
  "features": ["feature_1", "feature_2"]
}`,
  },
  {
    id: 'sui-overflow-2026',
    title: 'Sui Overflow 2026',
    year: 2026,
    categories: ['web', 'ai'],
    shortDescription:
      'Hackathon entry — an on-chain AI agent that streams inference results with verifiable proof.',
    description:
      'A hackathon entry exploring verifiable AI inference — linking model, prompt, and result hashes on-chain for transparency.',
    overview:
      'Sui Overflow 2026 explores verifiable AI inference. Every inference call emits an on-chain receipt linking the model hash, prompt hash, and result hash — so anyone can verify what produced a given answer.',
    problem:
      'AI agents are black boxes — no verifiable link between the model that produced a result and the result itself.',
    objectives: [
      'Emit an on-chain receipt for every inference call.',
      'Store model + prompt + result hashes.',
      'Enable any third party to verify the chain of custody.',
    ],
    features: [
      'On-chain inference receipts',
      'Model hash + prompt hash + result hash',
      'Verifiable by anyone',
      'Streaming inference UI',
    ],
    technologies: ['Sui Move', 'React', 'LLM', 'Walrus'],
    status: 'Hackathon project',
    theme: 'data-viz',
    image: '/images/sui.png',
    githubUrl: 'https://github.com/thijienchikot501',
    liveUrl: null,
    interactions: {
      transcripts: [
        { tag: 'ON-CHAIN', body: 'tx 0x7f3a...c9e2 · verified', icon: 'CheckCircle2' },
        { tag: 'PROOF', body: 'model_hash + result_hash stored', icon: 'FileText' },
        { tag: 'AGENT', body: 'Streaming inference · 3 tokens/s', icon: 'Sparkles' },
      ],
    },
    architecture: {
      problem:
        'AI agents are black boxes — no verifiable link between the model that produced a result and the result itself.',
      decision:
        'Stored the model hash + prompt hash on Sui at the moment of inference. Result is linked to an on-chain receipt anyone can verify.',
      outcome:
        'A working prototype that emits a Sui transaction for every inference call — verifiable by anyone.',
    },
    code: `// sources/inference_receipt.move
module overflow::receipt {
    use sui::object::{Self, UID};
    use sui::tx_context::{Self, TxContext};
    use sui::transfer;

    struct Receipt has key, store {
        id: UID,
        model_hash: vector<u8>,
        prompt_hash: vector<u8>,
        result_hash: vector<u8>,
        created_at_ms: u64,
    }

    public entry fun emit(
        model_hash: vector<u8>,
        prompt_hash: vector<u8>,
        result_hash: vector<u8>,
        ctx: &mut TxContext
    ) {
        let r = Receipt {
            id: object::new(ctx),
            model_hash,
            prompt_hash,
            result_hash,
            created_at_ms: tx_context::epoch(ctx),
        };
        transfer::share_object(r);
    }
}`,
    sampleOutput: `{
  "tx_hash": "0x7f3a9c2e1b8f4a5d...c9e2f1a4",
  "model_hash": "sha256:8b3f...c1a2",
  "prompt_hash": "sha256:2d1e...f9b3",
  "result_hash": "sha256:b92c...0e7d",
  "verified_on_chain": true
}`,
  },
];