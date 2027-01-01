import json

with open('backend/app/data/pathways.json', 'r', encoding='utf-8') as f:
    pathways = json.load(f)
with open('backend/app/data/careers.json', 'r', encoding='utf-8') as f:
    careers = json.load(f)
with open('backend/app/data/subjects.json', 'r', encoding='utf-8') as f:
    subjects = json.load(f)
with open('backend/app/data/quizzes.json', 'r', encoding='utf-8') as f:
    quizzes = json.load(f)
with open('backend/app/data/practice_tasks.json', 'r', encoding='utf-8') as f:
    tasks = json.load(f)

content = f"""import {{ Pathway, Career, Subject, QuizQuestion, PracticeTask }} from '../types';

export const MOCK_PATHWAYS: Pathway[] = {json.dumps(pathways, indent=2)};

export const MOCK_CAREERS: Career[] = {json.dumps(careers, indent=2)};

export const MOCK_SUBJECTS: Subject[] = {json.dumps(subjects, indent=2)};

export const MOCK_QUIZZES: QuizQuestion[] = {json.dumps(quizzes, indent=2)};

export const MOCK_TASKS: PracticeTask[] = {json.dumps(tasks, indent=2)};
"""

with open('frontend/src/data/mockLearnPath.ts', 'w', encoding='utf-8') as f:
    f.write(content)

print('Successfully generated frontend/src/data/mockLearnPath.ts')
