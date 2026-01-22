import { ReactNode, useState } from 'react';

interface DropdownProps {
    trigger: ReactNode;
    children: ReactNode;
}

export default function Dropdown({ trigger, children }: DropdownProps) {
    const [open, setOpen] = useState(false);

    return (
        <div className="relative">
            <div onClick={() => setOpen(!open)}>{trigger}</div>
            {open && (
                <>
                    <div
                        className="fixed inset-0 z-40"
                        onClick={() => setOpen(false)}
                    />
                    <div className="absolute right-0 z-50 mt-2 w-48 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5">
                        <div className="py-1" onClick={() => setOpen(false)}>
                            {children}
                        </div>
                    </div>
                </>
            )}
        </div>
    );
}
