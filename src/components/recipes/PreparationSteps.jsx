function PreparationSteps({ instructions = "" }) {
    const steps = instructions
        .split(/\n\n+/)
        .map((block) => block.replace(/\s+/g, " ").trim())
        .filter(Boolean)
        .flatMap((block) => block
            .split(/(?<=[.!?])\s+/)
            .map((step) => step.trim())
            .filter(Boolean))

    return (
        <section className="recipe-method">
            <p className="recipes-eyebrow">Method</p>
            <h2>Let&apos;s make something good.</h2>
            {steps.length > 0 && (
                <ol className="recipe-steps">
                    {steps.map((step, index) => {
                        const match = step.match(/^(.+?[.!?])\s*(.*)$/)
                        const title = match?.[1] || step
                        const detail = match?.[2] || ""

                        return (
                            <li key={`${step}-${index}`}>
                                <h3>{title}</h3>
                                {detail && <p>{detail}</p>}
                            </li>
                        )
                    })}
                </ol>
            )}
        </section>
    )
}

export default PreparationSteps
