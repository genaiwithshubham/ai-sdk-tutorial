import { Sparkles } from "lucide-react"
import { useCompletion } from "@ai-sdk/react"

type AISummarizeProps = {
    id?: string
}

export function BlogSummary({ id }: AISummarizeProps) {
    const { isLoading, error, completion, complete } = useCompletion({
        api: "http://localhost:3001/api/ai/summarize?withStreaming=true",
        body: {
            id
        },
        streamProtocol: 'text'
    })


    return (
        <div className="space-y-4">
            <button
                onClick={() => complete("")}
                disabled={isLoading || !id}
                className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
                <Sparkles size={16} className="mr-2" />
                {isLoading ? 'Generating...' : 'Generate Summary'}
            </button>

            {completion && (
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                    <h3 className="font-semibold text-blue-900 mb-2">
                        Summary
                    </h3>
                    <div className="whitespace-pre-wrap">
                        {completion}
                        {isLoading && <span className="animate-pulse">▋</span>}
                    </div>
                </div>
            )}

            {error && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
                    <h3 className="font-semibold text-red-900 mb-2">Error</h3>
                    <p className="text-red-700">{error.message}</p>
                </div>
            )}
        </div>
    );
}