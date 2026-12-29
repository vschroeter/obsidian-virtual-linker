export function isPathInDirectories(path: string, directories: string[]): boolean {
    const pathSegments = path.replace(/\\/g, '/').replace(/^\/+|\/+$/g, '').split('/');

    return directories.some((directory) => {
        const directorySegments = directory.replace(/\\/g, '/').replace(/^\/+|\/+$/g, '').split('/');
        return (
            directorySegments[0].length > 0 &&
            pathSegments.some((_, index) =>
                directorySegments.every((segment, offset) => pathSegments[index + offset] === segment)
            )
        );
    });
}
