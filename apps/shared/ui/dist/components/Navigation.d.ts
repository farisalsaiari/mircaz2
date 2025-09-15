import { h } from 'preact';
interface NavItem {
    label: string;
    href: string;
    icon?: any;
}
interface NavigationProps {
    items: NavItem[];
    className?: string;
}
export declare function Navigation({ items, className }: NavigationProps): h.JSX.Element;
export {};
//# sourceMappingURL=Navigation.d.ts.map