function PreparationSteps({ instructions }) {
    const steps = instructions
        .split(/\r?\n+/)
        .map((step) => step.trim())
        .filter(Boolean)

    return (
        <section className="recipe-method" aria-labelledby="recipe-method-heading">
            <p className="recipes-eyebrow">The method</p>
            <h2 id="recipe-method-heading">Let's make something good.</h2>
            <ol className="recipe-steps">
                {steps.map((step, index) => {
                    const sentenceEnd = step.search(/[.!?](?:\s|$)/)
                    const title = sentenceEnd < 0 ? step : step.slice(0, sentenceEnd + 1)
                    const detail = step.slice(title.length).trim()

                    return (
                        <li key={`${index}-${step.slice(0, 24)}`}>
                            <h3>{title}</h3>
                            {detail && <p>{detail}</p>}
                        </li>
                    )
                })}
            </ol>
        </section>
    )
}

export default PreparationSteps