import * as React from 'react';
import { FormRendererComponent } from '@syncfusion/ej2-react-form-renderer';
import { SampleBase } from '../common/sample-base';
import { pagingSchema } from './datasource';

export class MultiPageWizard extends SampleBase<{}, {}> {
    public render(): JSX.Element {
        return (
            <main>
                <div className="col-lg-12 control-section">
                    <div className="control-wrapper">
                        <FormRendererComponent id="form-renderer-control" schema={pagingSchema} />
                    </div>
                </div>
                <div id="action-description">
                    <p>
                        This sample demonstrates a multi-page form rendered using the Form Renderer component. Use the
                        provided page navigation controls to progress through and complete the chronic care follow-up
                        assessment.
                    </p>
                </div>
                <div id="description">
                    <p>
                        The assessment is divided into three pages: <b>Pre-Visit Intake</b>, <b>Clinical Review</b>,
                        and <b>Care Plan</b>. A <b>Matrix</b> form field collects multiple-choice responses. The
                        progress step bar highlights the current page, and a thank-you page is displayed after
                        successful submission.
                    </p>
                </div>
            </main>
        );
    }
}