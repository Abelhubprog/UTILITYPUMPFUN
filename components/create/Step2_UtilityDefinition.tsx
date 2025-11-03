import React, { useState } from 'react';
import { NewTokenData, UtilityType } from '../../types';
import { useToast } from '../../contexts/ToastContext';
import UploadIcon from '../icons/UploadIcon';
import LinkIcon from '../icons/LinkIcon';

interface Step2Props {
    data: NewTokenData;
    onUpdate: (data: Partial<NewTokenData>) => void;
}

const getYoutubeEmbedUrl = (url: string): string | null => {
    if (!url) return null;
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
    const match = url.match(regExp);
    if (match && match[2].length === 11) {
        return `https://www.youtube.com/embed/${match[2]}`;
    }
    return null;
};

const Step2_UtilityDefinition: React.FC<Step2Props> = ({ data, onUpdate }) => {
    const [inputType, setInputType] = useState<'link' | 'upload'>('link');
    const { addToast } = useToast();

    const handleUtilityChange = (update: Partial<NewTokenData['utility']>) => {
        onUpdate({ utility: { ...data.utility, ...update } });
    };
    
    const handleDetailsChange = (update: Partial<NewTokenData['utility']['details']>) => {
        handleUtilityChange({ details: { ...data.utility.details, ...update } });
    };

    const handleTypeChange = (newType: UtilityType) => {
        handleUtilityChange({
            type: newType,
            details: {}
        });
    }

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        const fileType = file.type.split('/')[0] as 'image' | 'video' | 'audio';
        if (!['image', 'video', 'audio'].includes(fileType)) {
            addToast('Unsupported file type. Please upload an image, video, or audio file.', 'error');
            return;
        }

        const reader = new FileReader();
        reader.onload = (event) => {
            handleDetailsChange({ 
                media: { type: fileType, dataUrl: event.target?.result as string, name: file.name },
                url: undefined // Clear other details
            });
        };
        reader.readAsDataURL(file);
    };

    const renderDetailInput = () => {
        switch (data.utility.type) {
            case UtilityType.AIAgent:
            case UtilityType.API:
                 return (
                     <div>
                        <label htmlFor="apiEndpoint" className="block text-sm font-medium text-text-secondary mb-1">API Endpoint URL</label>
                        <input id="apiEndpoint" type="text" placeholder="https://api.myservice.com/v1" value={data.utility.details.apiEndpoint || ''} onChange={(e) => handleDetailsChange({ apiEndpoint: e.target.value, media: undefined })} className="w-full bg-background border border-border rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary focus:outline-none" />
                    </div>
                );
            case UtilityType.GitHubRepo:
                 return (
                     <div>
                        <label htmlFor="repoUrl" className="block text-sm font-medium text-text-secondary mb-1">GitHub Repository URL</label>
                        <input id="repoUrl" type="text" placeholder="https://github.com/my-org/my-repo" value={data.utility.details.repo || ''} onChange={(e) => handleDetailsChange({ repo: e.target.value, media: undefined })} className="w-full bg-background border border-border rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary focus:outline-none" />
                    </div>
                );
            case UtilityType.Brand:
            case UtilityType.Content:
                 const embedUrl = getYoutubeEmbedUrl(data.utility.details.url || '');
                return (
                    <div className="space-y-4">
                        <div className="flex bg-border p-1 rounded-lg">
                             <button onClick={() => setInputType('link')} className={`w-1/2 py-2 text-center font-semibold rounded-md transition flex items-center justify-center gap-2 ${inputType === 'link' ? 'bg-primary text-white' : 'text-text-secondary'}`}><LinkIcon className="w-5 h-5"/>Link</button>
                             <button onClick={() => setInputType('upload')} className={`w-1/2 py-2 text-center font-semibold rounded-md transition flex items-center justify-center gap-2 ${inputType === 'upload' ? 'bg-primary text-white' : 'text-text-secondary'}`}><UploadIcon className="w-5 h-5" />Upload</button>
                        </div>
                        {inputType === 'link' ? (
                             <div>
                                <label htmlFor="contentUrl" className="block text-sm font-medium text-text-secondary mb-1">Content/Brand URL (YouTube supported)</label>
                                <input id="contentUrl" type="text" placeholder="https://myproject.com or YouTube link" value={data.utility.details.url || ''} onChange={(e) => handleDetailsChange({ url: e.target.value, media: undefined })} className="w-full bg-background border border-border rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary focus:outline-none" />
                             </div>
                        ) : (
                             <div>
                                <label htmlFor="mediaUpload" className="block text-sm font-medium text-text-secondary mb-1">Upload Media (Image, Video, Audio)</label>
                                <input id="mediaUpload" type="file" onChange={handleFileChange} accept="image/*,video/*,audio/*" className="w-full text-sm text-text-secondary file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-primary file:text-white hover:file:bg-primary-hover file:cursor-pointer" />
                            </div>
                        )}
                        {/* Preview Section */}
                        {(data.utility.details.media || embedUrl) && (
                            <div className="pt-4 border-t border-border">
                                <h4 className="text-sm font-semibold text-text-secondary mb-2">Preview</h4>
                                <div className="bg-background p-2 rounded-lg border border-border">
                                {data.utility.details.media ? (
                                    <>
                                        {data.utility.details.media.type === 'image' && <img src={data.utility.details.media.dataUrl} alt="preview" className="max-w-full rounded" />}
                                        {data.utility.details.media.type === 'video' && <video src={data.utility.details.media.dataUrl} controls className="w-full rounded" />}
                                        {data.utility.details.media.type === 'audio' && <audio src={data.utility.details.media.dataUrl} controls className="w-full" />}
                                    </>
                                ) : embedUrl ? (
                                    <div className="aspect-video"><iframe className="w-full h-full rounded-lg" src={embedUrl} title="YouTube video player" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen></iframe></div>
                                ) : null}
                                </div>
                            </div>
                        )}
                    </div>
                );
            default:
                return null;
        }
    };
    
    return (
        <div className="space-y-6">
            <h2 className="text-2xl font-bold text-center">Define Your Token's Utility</h2>
            <p className="text-text-secondary text-center">This is what makes your token unique. Describe its purpose and provide a link to it.</p>
            
            <div>
                <label htmlFor="utilityType" className="block text-sm font-medium text-text-secondary mb-1">Utility Type</label>
                 <select 
                    id="utilityType"
                    value={data.utility.type}
                    onChange={(e) => handleTypeChange(e.target.value as UtilityType)}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary focus:outline-none"
                >
                    {Object.values(UtilityType).map(type => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                </select>
            </div>

            <div>
                <label htmlFor="utilityDescription" className="block text-sm font-medium text-text-secondary mb-1">Utility Description</label>
                <textarea
                    id="utilityDescription"
                    rows={3}
                    placeholder="Describe what your token does or what it gives access to..."
                    value={data.utility.description}
                    onChange={(e) => handleUtilityChange({ description: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary focus:outline-none"
                />
            </div>
            
            {renderDetailInput()}
        </div>
    );
};

export default Step2_UtilityDefinition;
