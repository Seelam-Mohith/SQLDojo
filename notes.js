function renderStudyNotes(chapter) {
  const topics = chapter.topics || [];
  const contents = `<nav class="lesson-contents" aria-label="Chapter topics"><h3>In this chapter</h3><ol>${topics.map((topic, index) => `<li><a href="#topic-${chapter.id}-${index}">${esc(topic.title)}</a></li>`).join('')}</ol></nav>`;
  return contents + `<div class="lesson-topics">${topics.map((topic, index) => `
    <article class="lesson-topic" id="topic-${chapter.id}-${index}" aria-labelledby="heading-${chapter.id}-${index}">
      <h3 id="heading-${chapter.id}-${index}"><span class="topic-number">${index + 1}.</span> ${esc(topic.title)}</h3>
      ${topic.definition ? `<p class="topic-definition"><strong>${esc(topic.label || 'Definition')}:</strong> ${esc(topic.definition)}</p>` : ''}
      ${(topic.points || []).length ? `<ul class="topic-points">${topic.points.map(point => `<li>${point.term ? `<strong>${esc(point.term)}:</strong> ` : ''}${esc(point.text)}${point.example ? `<p class="point-example"><strong>Example:</strong> ${esc(point.example)}</p>` : ''}</li>`).join('')}</ul>` : ''}
      ${(topic.steps || []).length ? `<h4>Step by step</h4><ol class="topic-steps">${topic.steps.map(step => `<li>${esc(step)}</li>`).join('')}</ol>` : ''}
      ${topic.example ? `<p class="topic-example"><strong>Example:</strong> ${esc(topic.example)}</p>` : ''}
      ${topic.note ? `<p class="topic-note"><strong>Remember:</strong> ${esc(topic.note)}</p>` : ''}
      ${topic.sql ? `<pre><code>${esc(topic.sql)}</code></pre>` : ''}
    </article>`).join('')}</div>`;
}

function studySearchText(chapter) {
  return [chapter.title, ...(chapter.topics || []).map(topic => [
    topic.title, topic.definition, topic.example, topic.note, topic.sql,
    ...(topic.points || []).map(point => [point.term, point.text, point.example].filter(Boolean).join(' ')),
    ...(topic.steps || [])
  ].filter(Boolean).join(' ')), ...(chapter.examples || []).map(example => [example.title, example.explanation, example.sql].join(' '))].join(' ');
}
