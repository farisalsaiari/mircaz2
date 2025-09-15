interface AsyncState<T> {
    data: T | null;
    loading: boolean;
    error: Error | null;
}
/**
 * Hook for handling async operations
 */
export declare function useAsync<T>(asyncFunction: () => Promise<T>, dependencies?: any[]): AsyncState<T>;
export {};
//# sourceMappingURL=useAsync.d.ts.map