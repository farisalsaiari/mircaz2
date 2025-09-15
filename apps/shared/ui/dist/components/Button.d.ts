import { JSX } from 'preact';
interface ButtonProps extends JSX.HTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
    size?: 'sm' | 'md' | 'lg';
    disabled?: boolean;
    loading?: boolean;
    className?: string;
    children: preact.ComponentChildren;
    type?: 'button' | 'submit' | 'reset';
}
export declare function Button({ variant, size, disabled, loading, className, children, type, ...props }: ButtonProps): JSX.Element;
export {};
//# sourceMappingURL=Button.d.ts.map