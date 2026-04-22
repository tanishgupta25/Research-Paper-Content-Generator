const form = document.getElementById("generator-form");
const topicInput = document.getElementById("topic");
const output = document.getElementById("output");
const statusText = document.getElementById("status-text");
const copyButton = document.getElementById("copy-button");
const sampleButton = document.getElementById("sample-button");

const sampleTopic = "Artificial intelligence for early disease detection in public healthcare systems";

const titleCase = (value) =>
  value
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

const cleanTopic = (topic) => topic.replace(/[{}]/g, "").trim();

function buildPaper(topic) {
  const normalizedTopic = cleanTopic(topic);
  const topicTitle = titleCase(normalizedTopic);
  const shortTopic = normalizedTopic.toLowerCase();

  const sections = [
    {
      heading: "Title",
      content: `${topicTitle}: A Research-Oriented Analytical Study`,
    },
    {
      heading: "Abstract",
      content:
        `This paper examines ${shortTopic} as an important area of academic and practical inquiry. ` +
        `The study is motivated by the increasing need to understand how this topic influences policy, institutional practice, and future innovation across relevant domains. ` +
        `The paper synthesizes established scholarly ideas, identifies recurring conceptual patterns, and proposes a structured methodological direction for systematic investigation. ` +
        `A qualitative-analytical research design is suggested to examine major variables, relationships, and implementation conditions associated with the topic. ` +
        `The discussion further outlines expected findings related to efficiency, decision quality, accessibility, sustainability, or overall system improvement, depending on the application context. ` +
        `The study argues that rigorous examination of ${shortTopic} can support stronger evidence-based decision making and contribute to theoretical as well as applied knowledge. ` +
        `Overall, the paper offers an organized foundation for future academic inquiry and practical development in this field.`,
    },
    {
      heading: "Introduction",
      content:
        `${topicTitle} has emerged as a significant subject of contemporary research because it intersects with technological development, institutional transformation, and social need. ` +
        `In many settings, the topic is associated with changing expectations regarding performance, reliability, ethical responsibility, and long-term impact. ` +
        `As research communities continue to examine the opportunities and constraints of this area, there is growing demand for clear conceptual framing and structured analysis. ` +
        `The present paper addresses this need by exploring the relevance of ${shortTopic}, outlining major academic conversations, and proposing a possible research methodology. ` +
        `The objective is to present a coherent discussion that supports future studies, improves scholarly understanding, and offers a basis for practical implementation.`,
    },
    {
      heading: "Literature Review",
      content:
        `Previous research has approached ${shortTopic} from several important perspectives. ` +
        `First, foundational studies have emphasized the importance of conceptual clarity, arguing that strong definitions and analytical boundaries are necessary for meaningful comparison across contexts. ` +
        `Second, applied research has explored how domain-specific implementation affects outcomes, showing that organizational setting, resource availability, and user readiness often shape performance. ` +
        `Third, several scholars have highlighted the role of data quality, measurement standards, and evaluation criteria in determining whether research claims can be generalized. ` +
        `Fourth, critical discussions in the literature have focused on ethical concerns, fairness, transparency, and the possibility of unequal benefit distribution when systems are introduced without inclusive planning. ` +
        `Fifth, recent interdisciplinary work has suggested that long-term success depends not only on technical capability but also on governance structures, stakeholder trust, and adaptive policy design. ` +
        `Taken together, these lines of prior work indicate that ${shortTopic} should be studied as a multidimensional issue rather than as a purely technical or isolated phenomenon.`,
    },
    {
      heading: "Methodology",
      content:
        `A suitable methodology for this topic would be a mixed conceptual and applied research framework. ` +
        `The study may begin with a structured review of academic sources to identify major variables, theoretical assumptions, and recurring challenges. ` +
        `This stage can be followed by a comparative system design in which the topic is examined across selected case environments or representative use scenarios. ` +
        `Data collection may include document analysis, expert interviews, survey feedback, or secondary datasets depending on the field of application. ` +
        `The analytical process should evaluate effectiveness, limitations, user impact, and implementation feasibility through clearly defined performance indicators. ` +
        `To strengthen validity, the research design should incorporate triangulation, transparent inclusion criteria, and a discussion of ethical considerations, especially where decision support, automation, or public impact is involved.`,
    },
    {
      heading: "Results & Discussion",
      content:
        `The expected results of this study would likely show that ${shortTopic} offers meaningful benefits when supported by appropriate design, governance, and contextual adaptation. ` +
        `Positive outcomes may include improved efficiency, stronger analytical capability, better decision support, and enhanced responsiveness within the target environment. ` +
        `However, the discussion would also be expected to reveal that successful implementation depends on factors such as infrastructure quality, stakeholder acceptance, regulatory alignment, and ongoing monitoring. ` +
        `The findings may further indicate that simplified adoption models produce weaker outcomes than carefully integrated strategies that account for ethical, technical, and organizational dimensions. ` +
        `These expected results support the argument that future research should balance innovation with critical evaluation, ensuring that progress in this area remains both effective and socially responsible.`,
    },
    {
      heading: "Conclusion",
      content:
        `In conclusion, ${topicTitle} represents a valuable and timely field of research with relevance for both theory and practice. ` +
        `The present discussion has outlined the academic importance of the topic, summarized major directions in prior research, and proposed a method for systematic investigation. ` +
        `The analysis suggests that meaningful progress requires interdisciplinary thinking, careful evaluation, and context-sensitive implementation. ` +
        `Future studies should build on this foundation by testing the topic in real-world conditions, refining assessment metrics, and examining long-term implications across different institutional settings. ` +
        `A structured and evidence-based approach to ${shortTopic} can therefore contribute significantly to scholarly advancement and informed practical development.`,
    },
  ];

  return sections;
}

function renderPaper(sections) {
  output.classList.remove("empty");
  output.innerHTML = sections
    .map(
      (section, index) => `
        <section class="section" style="animation-delay:${index * 70}ms">
          <h3>${section.heading}</h3>
          <p>${section.content}</p>
        </section>
      `
    )
    .join("");
}

function collectPlainText(sections) {
  return sections.map((section) => `${section.heading}\n\n${section.content}`).join("\n\n");
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const topic = topicInput.value.trim();

  if (!topic) {
    statusText.textContent = "Please enter a topic before generating content.";
    output.classList.add("empty");
    output.innerHTML = "<p>Your generated paper sections will appear here.</p>";
    return;
  }

  const sections = buildPaper(topic);
  renderPaper(sections);
  output.dataset.plainText = collectPlainText(sections);
  statusText.textContent = `Academic content generated for: ${cleanTopic(topic)}`;
});

copyButton.addEventListener("click", async () => {
  const plainText = output.dataset.plainText;

  if (!plainText) {
    statusText.textContent = "Generate content first, then copy the output.";
    return;
  }

  await navigator.clipboard.writeText(plainText);
  statusText.textContent = "Generated content copied to clipboard.";
});

sampleButton.addEventListener("click", () => {
  topicInput.value = sampleTopic;
  topicInput.focus();
  statusText.textContent = "Sample topic loaded. Generate whenever you're ready.";
});
