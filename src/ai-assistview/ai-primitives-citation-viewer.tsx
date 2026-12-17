import * as React from 'react';
import { CitationViewerPrimitive } from '@syncfusion/ej2-react-interactive-chat';
import { SampleBase } from '../common/sample-base';
import './ai-primitives-citation-viewer.css';

function setup(): () => void {
    const sources: any[] = [
        {
            id: 'handbook', index: 1, title: 'Employee handbook', siteName: 'Contoso HR',
            url: 'https://docs.contoso.com/hr/handbook.pdf', page: 14, section: 'Returns',
            quote: 'Store credit is issued for opened items.', score: 0.92, publishedAt: '2026-03-01'
        },
        {
            id: 'faq', index: 2, title: 'Returns policy FAQ', siteName: 'Contoso Support',
            url: 'https://support.contoso.com/returns-faq', section: 'Section 3 · Refunds',
            quote: 'Opened items are refunded as store credit.', score: 0.81
        },
        {
            id: 'receipt', index: 3, title: 'Receipt guide', siteName: 'Contoso Finance',
            url: 'https://finance.contoso.com/receipts', page: 2, section: 'Proof of purchase',
            quote: 'Keep the receipt for 30 days.'
        }
    ];

    const answer: HTMLElement = document.getElementById('answer');
    answer.innerHTML = 'Returns are accepted within 30 days of purchase. Opened items receive store credit [1][2]. ' +
        'Keep the receipt, note the restocking fee and ship the item back [3] within the window.';
    const attachment: any = CitationViewerPrimitive.attach(answer, sources, { showMetadata: false });

    return (): void => {
        if (attachment && attachment.destroy) {
            attachment.destroy();
        }
        answer.textContent = '';
    };
}

export class CitationViewer extends SampleBase<{}, {}> {
    private cleanup: () => void;

    componentDidMount(): void {
        this.cleanup = setup();
    }

    componentWillUnmount(): void {
        if (this.cleanup) {
            this.cleanup();
            this.cleanup = null;
        }
    }

    render() {
        return (
            <div className='control-pane'>
                <div className="col-lg-12 control-section">
                    <div className="primitive-citation-viewer">
                        <section className="demo-section">
                            <h4>Returns policy</h4>
                            <div id="answer" className="demo-answer"></div>
                        </section>
                    </div>
                </div>
                <div id="action-description">
                    <p>This sample demonstrates the Citation Viewer primitive, which turns [n] markers in an answer into citation chips with source details.</p>
                </div>
                <div id="description">
                    <p>In this example, the <code>CitationViewerPrimitive.attach</code> method scans an element for markers such as <code>[1]</code> and replaces them with citation chips linked to the <code>sources</code> you pass in. Hover, focus or select a chip to see the source title, site, page, quote and relevance score. Runs of adjacent markers, such as <code>[1][2]</code>, are grouped.</p>
                </div>
            </div>
        );
    }
}
