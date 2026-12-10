function LessonTableOfContents({ blocks }) {
    const headings = blocks.filter(
        (block) => block.type === "heading"
    )

    console.log("Lesson headings:", headings)

    if (headings.length === 0) {
        return null
    }

    function handleClick(id) {
        document.getElementById(id)?.scrollIntoView({
            behavior: "smooth",
            block: "start",
        })
    }

    return (
        <nav className="space-y-2">
            <h2 className="text-xl font-semibold">
                Содержание урока
            </h2>

            <ul className="space-y-1">
                {headings.map((heading) => {
                    const level = Math.min(
                        6,
                        Math.max(1, Number(heading.content.level) || 1)
                    )

                    return (
                        <li key={heading.id}>
                            <button
                                type="button"
                                onClick={() => handleClick(heading.id)}
                                className="w-full text-left text-base text-muted-foreground hover:text-foreground"
                                style={{ paddingLeft: `${(level - 1) * 12}px` }}
                            >
                                {heading.content.text}
                            </button>
                        </li>
                    )
                })}
            </ul>
        </nav>
    )
}

export default LessonTableOfContents