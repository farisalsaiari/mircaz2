import { h, ComponentChildren } from 'preact';
interface LayoutProps {
    children: ComponentChildren;
    sidebar?: ComponentChildren;
    header?: ComponentChildren;
    className?: string;
}
export declare function Layout({ children, sidebar, header, className }: LayoutProps): h.JSX.Element;
export {};
//# sourceMappingURL=Layout.d.ts.map