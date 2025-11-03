import React from 'react';

interface MarkdownRendererProps {
    content: string;
}

const MarkdownRenderer: React.FC<MarkdownRendererProps> = ({ content }) => {
    const renderContent = () => {
        const lines = content.split('\n');
        const elements: React.ReactNode[] = [];
        let listItems: React.ReactElement[] = [];

        const finalizeList = () => {
            if (listItems.length > 0) {
                elements.push(
                    <ul key={`ul-${elements.length}`} className="list-disc pl-5 space-y-1">
                        {listItems}
                    </ul>
                );
                listItems = [];
            }
        };

        for (let i = 0; i < lines.length; i++) {
            const line = lines[i];

            // Headings
            if (line.startsWith('# ')) {
                finalizeList();
                elements.push(<h3 key={i} className="text-lg font-bold mt-4 mb-2">{line.substring(2)}</h3>);
                continue;
            }
            
            // List items
            if (line.startsWith('* ') || line.startsWith('- ')) {
                const text = line.substring(2);
                const styledText = text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
                listItems.push(<li key={i} dangerouslySetInnerHTML={{ __html: styledText }} />);
                continue;
            }

            // If we encounter a non-list item, finalize the previous list.
            finalizeList();
            
            // Paragraphs and bold text, but only if the line is not empty
            if (line.trim().length > 0) {
                const styledLine = line.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
                elements.push(<p key={i} dangerouslySetInnerHTML={{ __html: styledLine }} />);
            }
        }
        
        // Finalize any remaining list at the end of the content
        finalizeList();

        return elements;
    };

    return <>{renderContent()}</>;
};

export default MarkdownRenderer;