import { h, JSX } from 'preact';
interface CardProps extends JSX.HTMLAttributes<HTMLDivElement> {
    children: preact.ComponentChildren;
    className?: string;
    padding?: 'sm' | 'md' | 'lg';
    shadow?: 'sm' | 'md' | 'lg';
}
export declare function Card({ children, className, padding, shadow, onClick, ...props }: CardProps): h.JSX.Element;
export {};
//# sourceMappingURL=Card.d.ts.map