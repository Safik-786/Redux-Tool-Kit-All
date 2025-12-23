import React from 'react';

const Loader = ({
    size = 'md',
    variant = 'primary',
    text = '',
    centered = false
}) => {
    // Map size to Bootstrap spinner classes
    const sizeClass = {
        sm: 'spinner-border-sm',
        md: '',
        lg: ''
    }[size];

    // Container class for centering
    const containerClass = centered ? 'd-flex justify-content-center align-items-center' : 'd-inline-block';

    return (
        <div className={containerClass}>
            <div className={`spinner-border text-${variant} ${sizeClass}`} role="status">
                <span className="visually-hidden">{text}</span>
            </div>
            {text && (
                <span className={`ms-2 text-${variant}`}>
                    {text}
                </span>
            )}
        </div>
    );
};

export default Loader;