import * as React from 'react';
import { useEffect, useRef } from 'react';
import { AIAssistViewComponent, PromptRequestEventArgs } from '@syncfusion/ej2-react-interactive-chat';
import { updateSampleSection } from '../common/sample-base';
import { getOpenAIModelAssistview } from '../common/ai-service';
import './ai-checkpoints.css';

const Checkpoints = () => {
    useEffect(() => {
        updateSampleSection();
    }, []);

    const suggestion: string[] = [
        'Rewrite the title, then add a features list',
        'Make the README friendlier'
    ];
    const bannerTemplate: string = `<div class="banner-content">
        <div class="e-icons e-redo"></div>
        <h3>Checkpoints</h3>
        <p>A restore point is saved before each README edit. Restore puts the document back.</p>
    </div>`;
    const assistInstance = useRef<AIAssistViewComponent>(null);
    const abortControllerRef = useRef<AbortController | undefined>(undefined);
    const readmeRef = useRef('Welcome to Trailhop\n\nTrailhop helps you find hiking trails near you, plan routes with friends and track your progress.');
    const snapshotsRef = useRef<{ [key: string]: string }>({});
    const snapshotCountRef = useRef(0);

    const saveCheckpoint = (label: string) => {
        snapshotCountRef.current += 1;
        const id = 'readme-' + snapshotCountRef.current;
        snapshotsRef.current[id] = readmeRef.current;
        (assistInstance.current as any).addCheckpoint(label, id);
        return id;
    };

    const applyEdit = (change: string, text: string) => {
        const before = readmeRef.current;
        saveCheckpoint('Before: ' + change);
        readmeRef.current = text;
        (assistInstance.current as any).addDiff({ path: 'README.md', before: before, after: readmeRef.current });
    };

    const promptRequest = async (args: PromptRequestEventArgs) => {
        abortControllerRef.current = new AbortController();
        const prompt = (args.prompt || '').toLowerCase();
        if (prompt.indexOf('title') !== -1 || prompt.indexOf('features') !== -1) {
            applyEdit('rewrite the title', 'Trailhop\n\nFind hiking trails near you, plan routes with friends and track your progress.');
            applyEdit('add a features list', readmeRef.current + '\n\nFeatures\n- Nearby trail search\n- Shared route planning\n- Progress tracking');
        } else if (prompt.indexOf('friend') !== -1) {
            applyEdit('make the README friendlier', 'Welcome to Trailhop\n\nTrailhop is a friendly way to find hiking trails near you, plan routes with friends and track your progress.');
        }
        const result = await getOpenAIModelAssistview(args as any, abortControllerRef.current);
        if (result && result.response && assistInstance.current) {
            (assistInstance.current as any).addCheckpoint('Response ready');
            assistInstance.current.addPromptResponse(result.response, true);
        }
        if (assistInstance.current) {
            assistInstance.current.promptSuggestions = suggestion;
        }
    };

    const checkpointRestore = (args: any) => {
        if (!args || snapshotsRef.current[args.checkpointId] === undefined) {
            if (args) {
                args.cancel = true;
            }
            return;
        }
        readmeRef.current = snapshotsRef.current[args.checkpointId];
    };

    const stopResponse = () => {
        if (abortControllerRef.current) {
            abortControllerRef.current.abort();
        }
    };

    return (
        <div className='control-pane'>
            <div className="control-section">
                <div className="checkpoints-aiassistview">
                    <AIAssistViewComponent conversationStorage="Memory" id="aiAssistView" ref={assistInstance} bannerTemplate={bannerTemplate} layout="Full" showHeader={true} showCheckpoints={true} promptSuggestions={suggestion} promptRequest={promptRequest} checkpointRestore={checkpointRestore} stopRespondingClick={stopResponse} showConversationHistory={true}></AIAssistViewComponent>
                </div>
            </div>
            <div id="action-description">
                <p>This sample demonstrates checkpoints in the AI AssistView control. A restore point is recorded before each README edit, and Restore puts the document back.</p>
            </div>
            <div id="description">
                <p>In this example, send a suggestion to edit an in-memory README. <code>addCheckpoint</code> saves the document before each change, and <code>addDiff</code> shows the edit. <code>showCheckpoints</code> and <code>showHeader</code> keep those restore points available from the header. Restore raises <code>checkpointRestore</code>, which writes the saved text back. The assistant reply comes from the AI service through <code>addPromptResponse</code>.</p>
                <p><a target="_blank" href="https://ej2.syncfusion.com/react/documentation/api/ai-assistview#promptrequest">promptRequest</a> handles the prompt, and <code>stopRespondingClick</code> aborts the request. <a target="_blank" href="https://ej2.syncfusion.com/react/documentation/api/ai-assistview#bannertemplate">bannerTemplate</a> customizes the banner, and <a target="_blank" href="https://ej2.syncfusion.com/react/documentation/api/ai-assistview#promptsuggestions">promptSuggestions</a> offers the README edits. <code>conversationStorage</code> set to <code>Memory</code> keeps the conversation for the session.</p>
                        </div>
        </div>
    );
};
export default Checkpoints;
