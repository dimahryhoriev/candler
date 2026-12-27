export function preloadImage(
    url: string
) {
    return new Promise<void>((resolve, reject) => {
        const img = new Image();
        img.onload = () => resolve();
        img.onerror = () => reject(new Error("Failed to load avatar image"));
        img.src = url;
    });
};
