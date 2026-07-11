function getDragBounds() {
    return {
        width: document.documentElement.clientWidth || window.innerWidth,
        height: document.documentElement.clientHeight || window.innerHeight
    };
}

function getResizeBounds() {
    return {
        width: document.documentElement.clientWidth || window.innerWidth,
        height: document.documentElement.clientHeight || window.innerHeight
    };
}

export function installDraggableWindow(node, handle, storageKey) {
    if (!node || !handle) {
        return;
    }

    function readPosition() {
        try {
            const position = JSON.parse(window.localStorage.getItem(storageKey) || "null");
            if (Number.isFinite(position?.left) && Number.isFinite(position?.top)) {
                return position;
            }
        } catch (error) {
            // Ignore storage errors.
        }
        return null;
    }

    function writePosition(left, top) {
        try {
            window.localStorage.setItem(storageKey, JSON.stringify({ left, top }));
        } catch (error) {
            // Ignore storage errors.
        }
    }

    function clampPosition(left, top) {
        const rect = node.getBoundingClientRect();
        const bounds = getDragBounds();
        const maxLeft = Math.max(0, bounds.width - rect.width);
        const maxTop = Math.max(0, bounds.height - rect.height);
        return {
            left: Math.min(Math.max(0, left), maxLeft),
            top: Math.min(Math.max(0, top), maxTop)
        };
    }

    function setPosition(left, top, persist = false) {
        const next = clampPosition(left, top);
        node.style.left = `${next.left}px`;
        node.style.top = `${next.top}px`;
        node.style.right = "auto";
        node.style.bottom = "auto";
        if (persist) {
            writePosition(next.left, next.top);
        }
    }

    const storedPosition = readPosition();
    if (storedPosition) {
        requestAnimationFrame(() => setPosition(storedPosition.left, storedPosition.top));
    }

    handle.style.cursor = "move";
    handle.addEventListener("pointerdown", (event) => {
        if (event.button !== 0 || event.target?.closest?.("button, input, select, textarea, label, a")) {
            return;
        }
        event.preventDefault();
        event.stopPropagation();
        const rect = node.getBoundingClientRect();
        const offsetX = event.clientX - rect.left;
        const offsetY = event.clientY - rect.top;
        handle.setPointerCapture?.(event.pointerId);

        const onPointerMove = (moveEvent) => {
            moveEvent.preventDefault();
            setPosition(moveEvent.clientX - offsetX, moveEvent.clientY - offsetY);
        };
        const onPointerUp = (upEvent) => {
            handle.releasePointerCapture?.(event.pointerId);
            window.removeEventListener("pointermove", onPointerMove);
            window.removeEventListener("pointerup", onPointerUp);
            const nextRect = node.getBoundingClientRect();
            setPosition(nextRect.left, nextRect.top, true);
            upEvent.stopPropagation();
        };

        window.addEventListener("pointermove", onPointerMove);
        window.addEventListener("pointerup", onPointerUp, { once: true });
    });
}

export function installResizableWindow(node, handle, storageKey, { minWidth, minHeight }) {
    if (!node || !handle) {
        return;
    }

    function readSize() {
        try {
            const size = JSON.parse(window.localStorage.getItem(storageKey) || "null");
            if (Number.isFinite(size?.width) && Number.isFinite(size?.height)) {
                return size;
            }
        } catch (error) {
            // Ignore storage errors.
        }
        return null;
    }

    function writeSize(width, height) {
        try {
            window.localStorage.setItem(storageKey, JSON.stringify({ width, height }));
        } catch (error) {
            // Ignore storage errors.
        }
    }

    function setSize(width, height, persist = false) {
        const rect = node.getBoundingClientRect();
        node.style.left = `${rect.left}px`;
        node.style.top = `${rect.top}px`;
        node.style.right = "auto";
        node.style.bottom = "auto";
        const bounds = getResizeBounds();
        const maxWidth = Math.max(minWidth, bounds.width - rect.left);
        const maxHeight = Math.max(minHeight, bounds.height - rect.top);
        const nextWidth = Math.min(Math.max(minWidth, width), maxWidth);
        const nextHeight = Math.min(Math.max(minHeight, height), maxHeight);
        node.style.width = `${nextWidth}px`;
        node.style.minWidth = "0";
        node.style.height = `${nextHeight}px`;
        node.style.minHeight = "0";
        if (persist) {
            writeSize(nextWidth, nextHeight);
        }
    }

    const storedSize = readSize();
    if (storedSize && !node.classList.contains("ef-relic-tracker-collapsed")) {
        requestAnimationFrame(() => setSize(storedSize.width, storedSize.height));
    }
    node.__efApplyStoredSize = () => {
        const size = readSize();
        if (size) {
            setSize(size.width, size.height);
        }
    };

    handle.addEventListener("pointerdown", (event) => {
        if (event.button !== 0) {
            return;
        }
        event.preventDefault();
        event.stopPropagation();
        const rect = node.getBoundingClientRect();
        const startX = event.clientX;
        const startY = event.clientY;
        handle.setPointerCapture?.(event.pointerId);

        const onPointerMove = (moveEvent) => {
            moveEvent.preventDefault();
            setSize(rect.width + moveEvent.clientX - startX, rect.height + moveEvent.clientY - startY);
        };
        const onPointerUp = (upEvent) => {
            handle.releasePointerCapture?.(event.pointerId);
            window.removeEventListener("pointermove", onPointerMove);
            window.removeEventListener("pointerup", onPointerUp);
            const nextRect = node.getBoundingClientRect();
            setSize(nextRect.width, nextRect.height, true);
            upEvent.stopPropagation();
        };

        window.addEventListener("pointermove", onPointerMove);
        window.addEventListener("pointerup", onPointerUp, { once: true });
    });
}
