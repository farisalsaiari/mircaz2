import { h, JSX } from 'preact';
interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
    title?: string;
    children: JSX.Element | JSX.Element[];
    className?: string;
    size?: 'sm' | 'md' | 'lg' | 'xl';
}
export declare function Modal({ isOpen, onClose, title, children, className, size }: ModalProps): h.JSX.Element | null;
export {};
//# sourceMappingURL=Modal.d.ts.map