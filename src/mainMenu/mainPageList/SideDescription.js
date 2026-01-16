import React from 'react';
import './SideDescription.css';
import LOGO from './LOGO.png';


const SideDescription = ({ selectedItem, closeWindow, loading }) => {
    if (!selectedItem && !loading) {
        return null;
    }

    return (
        <div>
            {loading && (
                <div className="loading-screen">
                    <h2>Retrieving data</h2>
                    <svg className="pl" width="240" height="240" viewBox="0 0 240 240">
                        <circle className="pl__ring pl__ring--a" cx="120" cy="120" r="105" fill="none" stroke="#000" strokeWidth="20" strokeDasharray="0 660" strokeDashoffset="-330" strokeLinecap="round"></circle>
                        <circle className="pl__ring pl__ring--b" cx="120" cy="120" r="35" fill="none" stroke="#000" strokeWidth="20" strokeDasharray="0 220" strokeDashoffset="-110" strokeLinecap="round"></circle>
                        <circle className="pl__ring pl__ring--c" cx="85" cy="120" r="70" fill="none" stroke="#000" strokeWidth="20" strokeDasharray="0 440" strokeLinecap="round"></circle>
                        <circle className="pl__ring pl__ring--d" cx="155" cy="120" r="70" fill="none" stroke="#000" strokeWidth="20" strokeDasharray="0 440" strokeLinecap="round"></circle>
                    </svg>
                </div>
            )}
            {!loading && selectedItem && (
                <div className="side-window">
                    <div className="classification-section" style={{ display: 'flex', alignItems: 'center' }}>
                        <img src={LOGO} className="app-LOGO" alt="LOGO" class="item-icon" style={{ marginRight: '10px' }}/>
                        <h3 style={{fontSize: '18.72px' }}>{selectedItem.name}</h3>
                    </div>
                    <div className="classification-section">
                        <div id='bullet' className='bullet'>
                            <span className='number'>1</span>
                        </div>
                        <h4 style={{fontSize: '18.72px'}}>Health Classification: {selectedItem.health || 'Text has no classification'}</h4>
                    </div>
                    <div className="classification-section">
                        <div id='bullet' className='bullet'>
                            <span className='number'>2</span>
                        </div>
                        <h4 style={{fontSize: '18.72px' }}>Misinformation Classification: {selectedItem.misinformation || 'Undetermined'}</h4>
                    </div>
                    <p style={{ fontSize: '18.72px', marginLeft: '43px', fontWeight: 'bold', fontStyle: 'italic' }}>{selectedItem.description}</p>
                    {selectedItem.reference && (
                        <div className="reference-section">
                            <h4>Reference: </h4>
                            <div className="reference-list">
                                {selectedItem.reference}
                            </div>
                        </div>
                    )}
                    <button className="close-button" onClick={closeWindow}>Close</button>
                </div>
            )}
        </div>
    );
};

export default SideDescription;
