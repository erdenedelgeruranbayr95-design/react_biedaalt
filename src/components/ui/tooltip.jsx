import React from "react";

export const TooltipProvider = ({ children }) => {
    return <>{children}</>;
};

export const Tooltip = ({ children }) => {
    return <>{children}</>;
};

export const TooltipTrigger = ({ children, ...props }) => {
    return <div {...props}>{children}</div>;
};

export const TooltipContent = ({ children, ...props }) => {
    return (
        <div
            {...props}
            className="z-50 overflow-hidden rounded-md bg-slate-900 px-3 py-1.5 text-xs text-white shadow-md animate-in fade-in-0 zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95"
        >
            {children}
        </div>
    );
};
