const container = document.querySelector(".container");

let draggedItem = null;

document.querySelectorAll(".item").forEach(item => {

    item.addEventListener("dragstart", () => {
        draggedItem = item;

        setTimeout(() => {
            item.classList.add("dragging");
        }, 0);
    });

    item.addEventListener("dragend", () => {
        item.classList.remove("dragging");
        draggedItem = null;
    });

});

container.addEventListener("dragover", (e) => {

    e.preventDefault();

    const afterElement = getDragAfterElement(
        container,
        e.clientX
    );

    if (afterElement == null) {
        container.appendChild(draggedItem);
    }
    else {
        container.insertBefore(
            draggedItem,
            afterElement
        );
    }

});

function getDragAfterElement(container, mouseX) {

    const items = [
        ...container.querySelectorAll(".item:not(.dragging)")
    ];

    let closestItem = null;
    let closestOffset = Number.NEGATIVE_INFINITY;

    items.forEach(item => {

        const box = item.getBoundingClientRect();

        const offset =
            mouseX -
            box.left -
            box.width / 2;

        if (
            offset < 0 &&
            offset > closestOffset
        ) {
            closestOffset = offset;
            closestItem = item;
        }
    });

    return closestItem;
}