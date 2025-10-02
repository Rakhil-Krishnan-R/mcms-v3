// src/pages/admin/NewCompetition.tsx
import CreateCompetitionForm from "./competition/sections/CreateCompetitionForm";

export default function NewCompetition() {
    return (
        <div className="min-h-screen bg-gray-100 p-8">
            <div className="mx-auto max-w-3xl rounded-xl bg-white p-6 shadow">
                <h1 className="mb-4 text-2xl font-bold text-blue-700">Create New Competition</h1>
                <CreateCompetitionForm redirectOnSuccess />
            </div>
        </div>
    );
}
