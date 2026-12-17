import * as React from 'react';
import { useEffect } from 'react';
import { FormRendererComponent } from '@syncfusion/ej2-react-form-renderer';
import { updateSampleSection } from '../common/sample-base';
import { pagingSchema } from './datasource';

const MultiPageWizard = () => {
    useEffect(() => {
        updateSampleSection();
    }, []);

    return (
        <main>
            <div className="col-lg-12 control-section">
                <div className="control-wrapper">
                    <FormRendererComponent id="form-renderer-control" schema={pagingSchema} />
                </div>
            </div>
            <div id="action-description">
                <p>
                    This sample demonstrates a multi-page form rendered using the Form Renderer component. Use the provided page navigation controls to progress through and complete the chronic care follow-up assessment.
                </p>
            </div>
            <div id="description">
                <p>
                    The assessment is divided into three pages: <b>Pre-Visit Intake</b>, <b>Clinical Review</b>, and <b>Care Plan</b>. A <b>Matrix</b> form field is used to collect multiple-choice responses efficiently. The progress step bar at the top highlights the current step in the assessment, and a thank-you page is displayed automatically upon successful form submission.
                </p>
            </div>
        </main>
    );
};

export default MultiPageWizard;