/* AI Quest — learning content. Edit this file to change lessons, quizzes and glossary. */
window.AIQ_DATA = (function () {
  const MODULES = [
    /* ------------------------------------------------------------------ */
    {
      id: 'foundations',
      title: 'AI Foundations',
      subtitle: 'What AI really is, and how it works',
      icon: '🧠',
      color: '#D8E58B',
      blurb: 'Peek inside the machine: learn what AI is, how computers learn from data, how chatbots predict words, and where AI goes wrong.',
      lessons: [
        {
          id: 'foundations-1',
          title: 'What Is Artificial Intelligence?',
          minutes: 6,
          body: `
            <p>AI is already in tools you use, from the videos your phone recommends to apps that help you study. You do not always notice it.</p>
            <aside class="l-stat">
              <p class="l-stat-k">AI in Our Everyday Lives</p>
              <p class="l-stat-n">64%</p>
              <p>of U.S. teenagers aged 13–17 reported having used an AI chatbot.</p>
              <div class="l-stat-bar" aria-hidden="true"><i style="width:64%"></i></div>
              <p class="l-stat-src">Pew Research Center, 2025 · Survey of 1,458 teenagers [1]</p>
            </aside>
            <h3>What the term means</h3>
            <p>Artificial intelligence (AI) is a field of computer science that builds systems to interpret information and produce useful results: predictions, recommendations, decisions, or new content. [2]</p>
            <p>One system might recognize an object in a photo. Another might recommend a song from what you have played. A third might answer a question. Same field, different jobs.</p>
            <h3>Rules and machine learning</h3>
            <p>Not every program is AI. An alarm clock follows a set instruction: ring at a given time. A spam filter that has learned from earlier emails can sort a message it has never seen. [3]</p>
            <div class="l-split">
              <article class="l-ex l-ex-rule">
                <span class="l-ex-ic" aria-hidden="true"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8"/><path d="M12 8v4.5l2.5 1.5"/></svg></span>
                <h4>Traditional Software</h4>
                <p>Follows a programmed rule.</p>
                <p class="l-ex-pill">7:00 AM → Ring alarm</p>
              </article>
              <article class="l-ex l-ex-learn">
                <span class="l-ex-ic" aria-hidden="true"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="5.5" width="17" height="13" rx="2"/><path d="m4 7 8 6 8-6"/></svg></span>
                <h4>Machine Learning</h4>
                <p>Uses patterns learned from data.</p>
                <p class="l-ex-pill">New email → Spam prediction</p>
              </article>
            </div>
            <h3>Sort the examples</h3>
            <div id="labSlot" class="l-lab-slot l-open-slot"></div>
            <p>Machine learning is one way to build AI, not the whole field. Some systems use logical rules and knowledge that people write down directly. [2]</p>
            <h3>The field started in 1956</h3>
            <div class="l-year">
              <p class="l-year-k">The Dartmouth Workshop</p>
              <p class="l-year-n">1956</p>
              <p class="l-year-s">A foundational moment in AI research.</p>
            </div>
            <p>That summer, researchers met at Dartmouth College to study whether computers could do tasks associated with human intelligence. The workshop helped make artificial intelligence its own field. [4]</p>
            <p>Chatbots are a recent chapter in that longer history.</p>
            <h3>Limits</h3>
            <p>Doing an intelligent task does not mean a machine thinks the way a person does. What a system can and cannot do depends on how it was designed and trained.</p>
            <h3>Sources &amp; further reading</h3>
            <ol class="l-sources">
              <li>Pew Research Center (2025). Teens, Social Media and AI Chatbots 2025.</li>
              <li>OECD. Recommendation of the Council on Artificial Intelligence.</li>
              <li>Google. Introduction to Machine Learning.</li>
              <li>Google. The Founding and Future of AI.</li>
            </ol>`,
          takeaways: [
            'AI is already part of everyday tools, even when you do not notice it.',
            'Not every program is AI. A fixed rule is automation; learning patterns from data is machine learning.',
            'Machine learning is one approach to AI, not the entire field.'
          ],
          activity: 'sortAI'
        },
        {
          id: 'foundations-2',
          title: 'How Machines Learn',
          minutes: 8,
          body: `
            <p>A phone can recognize a face, and an inbox can sort spam, without a written rule for every case. Machine learning systems pick up relationships from examples.</p>
            <h3>Training data</h3>
            <p>In machine learning, a model learns from data so it can make predictions or generate content. The information it learns from is called training data. [3]</p>
            <aside class="l-flow" aria-label="How learning happens">
              <p class="l-k">How learning happens</p>
              <div class="l-flow-row">
                <figure>
                  <svg viewBox="0 0 88 88" aria-hidden="true"><g>
                    <circle cx="14" cy="14" r="7" fill="#F1EBD9"/><circle cx="36" cy="14" r="7" fill="#88A895"/><circle cx="58" cy="14" r="7" fill="#D8E58B"/><circle cx="80" cy="14" r="7" fill="#F1EBD9"/>
                    <circle cx="14" cy="36" r="7" fill="#88A895"/><circle cx="36" cy="36" r="7" fill="#D8E58B"/><circle cx="58" cy="36" r="7" fill="#F1EBD9"/><circle cx="80" cy="36" r="7" fill="#5E8A74"/>
                    <circle cx="14" cy="58" r="7" fill="#D8E58B"/><circle cx="36" cy="58" r="7" fill="#F1EBD9"/><circle cx="58" cy="58" r="7" fill="#88A895"/><circle cx="80" cy="58" r="7" fill="#D8E58B"/>
                    <circle cx="14" cy="80" r="7" fill="#F1EBD9"/><circle cx="36" cy="80" r="7" fill="#5E8A74"/><circle cx="58" cy="80" r="7" fill="#D8E58B"/><circle cx="80" cy="80" r="7" fill="#88A895"/>
                  </g></svg>
                  <figcaption>Training data</figcaption>
                </figure>
                <span class="l-flow-arrow" aria-hidden="true">→</span>
                <figure>
                  <svg viewBox="0 0 120 78" aria-hidden="true">
                    <g stroke="#88A895" stroke-width="1.2" opacity=".85">
                      <line x1="18" y1="14" x2="58" y2="12"/><line x1="18" y1="14" x2="58" y2="32"/><line x1="18" y1="14" x2="58" y2="52"/><line x1="18" y1="14" x2="58" y2="68"/>
                      <line x1="18" y1="39" x2="58" y2="12"/><line x1="18" y1="39" x2="58" y2="32"/><line x1="18" y1="39" x2="58" y2="52"/><line x1="18" y1="39" x2="58" y2="68"/>
                      <line x1="18" y1="64" x2="58" y2="12"/><line x1="18" y1="64" x2="58" y2="32"/><line x1="18" y1="64" x2="58" y2="52"/><line x1="18" y1="64" x2="58" y2="68"/>
                      <line x1="58" y1="12" x2="102" y2="39"/><line x1="58" y1="32" x2="102" y2="39"/><line x1="58" y1="52" x2="102" y2="39"/><line x1="58" y1="68" x2="102" y2="39"/>
                    </g>
                    <circle cx="18" cy="14" r="7" fill="#88A895"/><circle cx="18" cy="39" r="7" fill="#D8E58B"/><circle cx="18" cy="64" r="7" fill="#F1EBD9"/>
                    <circle cx="58" cy="12" r="6" fill="#F1EBD9"/><circle cx="58" cy="32" r="6" fill="#88A895"/><circle cx="58" cy="52" r="6" fill="#D8E58B"/><circle cx="58" cy="68" r="6" fill="#F1EBD9"/>
                    <circle cx="102" cy="39" r="9" fill="#D8E58B"/>
                  </svg>
                  <figcaption>Model</figcaption>
                </figure>
                <span class="l-flow-arrow" aria-hidden="true">→</span>
                <figure>
                  <svg viewBox="0 0 78 78" aria-hidden="true"><rect width="78" height="78" rx="16" fill="#D8E58B"/><path d="M22 40 l12 12 22-24" fill="none" stroke="#263E35" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>
                  <figcaption>Prediction</figcaption>
                </figure>
              </div>
              <p class="l-flow-back"><span>Measure error and adjust</span></p>
            </aside>
            <h3>Three kinds of learning</h3>
            <div class="l-ways">
              <article class="l-way">
                <span class="l-way-ic" aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z"/><circle cx="12" cy="12" r="2.5"/></svg></span>
                <div><h4>Supervised Learning</h4><p>Learns from examples that already have answers, such as emails labeled spam or not spam.</p></div>
              </article>
              <article class="l-way">
                <span class="l-way-ic" aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="6" cy="8" r="2"/><circle cx="16" cy="7" r="2"/><circle cx="12" cy="16" r="2"/><path d="M8 8.5 14 7.5M7.2 9.6l3.4 5M14.6 8.8 13.2 14.2"/></svg></span>
                <div><h4>Unsupervised Learning</h4><p>Looks for patterns when nobody has labeled the answers.</p></div>
              </article>
              <article class="l-way">
                <span class="l-way-ic lime" aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.5 14.2 8.6 19.6 9.2 15.6 12.8 16.7 18 12 15.4 7.3 18 8.4 12.8 4.4 9.2 9.8 8.6 12 3.5Z"/></svg></span>
                <div><h4>Reinforcement Learning</h4><p>Learns which actions to take from rewards it gets while acting in an environment. [3]</p></div>
              </article>
            </div>
            <h3>A 1936 flower dataset</h3>
            <aside class="l-iris">
              <p class="l-k">Real-world dataset · 1936</p>
              <div class="l-iris-row">
                <figure>
                  <svg viewBox="0 0 88 108" aria-hidden="true"><path d="M44 96 V58" stroke="#5E8A74" stroke-width="2"/><g fill="#F7F4EA" stroke="#263E35" stroke-width="1.1"><ellipse cx="44" cy="34" rx="8" ry="16" transform="rotate(0 44 46)"/><ellipse cx="44" cy="34" rx="8" ry="16" transform="rotate(72 44 46)"/><ellipse cx="44" cy="34" rx="8" ry="16" transform="rotate(144 44 46)"/><ellipse cx="44" cy="34" rx="8" ry="16" transform="rotate(216 44 46)"/><ellipse cx="44" cy="34" rx="8" ry="16" transform="rotate(288 44 46)"/></g><circle cx="44" cy="46" r="6" fill="#E3C44A" stroke="#263E35" stroke-width="1"/></svg>
                  <figcaption><b>Setosa</b><strong>150</strong><span>Flower samples</span></figcaption>
                </figure>
                <figure>
                  <svg viewBox="0 0 88 108" aria-hidden="true"><path d="M44 96 V58" stroke="#5E8A74" stroke-width="2"/><g fill="#D8E58B" stroke="#263E35" stroke-width="1.1"><ellipse cx="44" cy="32" rx="9" ry="17" transform="rotate(0 44 46)"/><ellipse cx="44" cy="32" rx="9" ry="17" transform="rotate(60 44 46)"/><ellipse cx="44" cy="32" rx="9" ry="17" transform="rotate(120 44 46)"/><ellipse cx="44" cy="32" rx="9" ry="17" transform="rotate(180 44 46)"/><ellipse cx="44" cy="32" rx="9" ry="17" transform="rotate(240 44 46)"/><ellipse cx="44" cy="32" rx="9" ry="17" transform="rotate(300 44 46)"/></g><circle cx="44" cy="46" r="6.5" fill="#F1EBD9" stroke="#263E35" stroke-width="1"/></svg>
                  <figcaption><b>Versicolor</b><strong>4</strong><span>Measurements</span></figcaption>
                </figure>
                <figure>
                  <svg viewBox="0 0 88 108" aria-hidden="true"><path d="M44 96 V58" stroke="#5E8A74" stroke-width="2"/><g fill="#263E35"><ellipse cx="44" cy="30" rx="10" ry="18" transform="rotate(0 44 46)"/><ellipse cx="44" cy="30" rx="10" ry="18" transform="rotate(45 44 46)"/><ellipse cx="44" cy="30" rx="10" ry="18" transform="rotate(90 44 46)"/><ellipse cx="44" cy="30" rx="10" ry="18" transform="rotate(135 44 46)"/></g><circle cx="44" cy="46" r="7" fill="#D8E58B"/></svg>
                  <figcaption><b>Virginica</b><strong>3</strong><span>Species</span></figcaption>
                </figure>
              </div>
              <p>The Iris dataset records measurements of flowers from three species. A classification model can use those numbers to tell the species apart. [5]</p>
              <p class="l-iris-src">R. A. Fisher, Iris Dataset · UCI Machine Learning Repository</p>
            </aside>
            <h3>Inside a neural network</h3>
            <p>A neural network is a set of connected units. Each connection has a number, called a weight, that changes how much that input affects the prediction.</p>
            <figure class="l-net">
              <svg viewBox="0 0 520 250" role="img" aria-label="Three inputs connect to a hidden layer of four units, which connect to one output.">
                <g stroke="#88A895" stroke-width="1.3">
                  <line x1="118" y1="46" x2="250" y2="28"/><line x1="118" y1="46" x2="250" y2="90"/><line x1="118" y1="46" x2="250" y2="152"/><line x1="118" y1="46" x2="250" y2="214"/>
                  <line x1="118" y1="118" x2="250" y2="28"/><line x1="118" y1="118" x2="250" y2="90"/><line x1="118" y1="118" x2="250" y2="152"/><line x1="118" y1="118" x2="250" y2="214"/>
                  <line x1="118" y1="190" x2="250" y2="28"/><line x1="118" y1="190" x2="250" y2="90"/><line x1="118" y1="190" x2="250" y2="152"/><line x1="118" y1="190" x2="250" y2="214"/>
                  <line x1="250" y1="28" x2="400" y2="118"/><line x1="250" y1="90" x2="400" y2="118"/><line x1="250" y1="152" x2="400" y2="118"/><line x1="250" y1="214" x2="400" y2="118"/>
                </g>
                <g fill="#263E35" font-size="13" font-family="ui-rounded, system-ui, sans-serif">
                  <text x="8" y="50">Input 1</text><text x="8" y="122">Input 2</text><text x="8" y="194">Input 3</text>
                </g>
                <circle cx="118" cy="46" r="16" fill="#88A895"/><circle cx="118" cy="118" r="16" fill="#88A895"/><circle cx="118" cy="190" r="16" fill="#88A895"/>
                <circle cx="250" cy="28" r="15" fill="#263E35"/><circle cx="250" cy="90" r="15" fill="#263E35"/><circle cx="250" cy="152" r="15" fill="#263E35"/><circle cx="250" cy="214" r="15" fill="#263E35"/>
                <circle cx="400" cy="118" r="22" fill="#D8E58B"/>
              </svg>
              <figcaption><span>Inputs</span><span>Hidden layer</span><span>Output</span></figcaption>
            </figure>
            <p>During training, a loss function measures how far a prediction is from the expected result. The algorithm adjusts the weights to shrink that error. [6]</p>
            <h3>Train a small model</h3>
            <div id="labSlot" class="l-lab-slot l-open-slot"></div>
            <h3>Overfitting</h3>
            <p>A model can look strong on its training examples and still fail on new ones. That is overfitting.</p>
            <p>Researchers test models on separate data, examples the model did not train on, to see whether the predictions still hold. [7]</p>
            <aside class="l-fit" aria-label="Understanding overfitting">
              <p class="l-k">Understanding overfitting</p>
              <svg viewBox="0 0 640 280" role="img" aria-label="Training loss falls and levels off. Validation loss falls, then rises after overfitting begins.">
                <line x1="64" y1="28" x2="64" y2="214" stroke="#F1EBD9" stroke-opacity=".45"/>
                <line x1="64" y1="214" x2="610" y2="214" stroke="#F1EBD9" stroke-opacity=".45"/>
                <text x="22" y="132" fill="#F1EBD9" font-size="13" font-family="ui-rounded, system-ui, sans-serif" transform="rotate(-90 22 132)" text-anchor="middle">Loss</text>
                <text x="336" y="248" fill="#F1EBD9" font-size="14" font-family="ui-rounded, system-ui, sans-serif" text-anchor="middle">Training iterations</text>
                <line x1="330" y1="46" x2="330" y2="214" stroke="#F1EBD9" stroke-dasharray="3 5" stroke-opacity=".8"/>
                <text x="342" y="40" fill="#F1EBD9" font-size="14" font-family="Georgia, serif">Overfitting begins</text>
                <path d="M70 46 C 150 62, 230 150, 320 176 C 390 188, 450 120, 530 62 C 575 40, 600 36, 608 34" fill="none" stroke="#F1EBD9" stroke-width="2.4" stroke-dasharray="7 6"/>
                <path d="M70 50 C 160 78, 240 168, 340 196 C 450 220, 540 214, 608 208" fill="none" stroke="#D8E58B" stroke-width="2.6"/>
              </svg>
              <p class="l-fit-key"><i></i> Training loss <b></b> Validation loss</p>
              <p class="l-fit-note">Conceptual illustration, not measured experimental data.</p>
            </aside>
            <h3>Training data and real cases</h3>
            <p class="l-think">If the training examples leave out situations the model will actually see, predictions for those situations are a guess.</p>
            <h3>Sources &amp; further reading</h3>
            <ul class="l-sources l-sources-named">
              <li><a href="https://developers.google.com/machine-learning/intro-to-ml/what-is-ml">[3] Google. What Is Machine Learning?</a></li>
              <li>[5] Fisher, R. A. Iris Dataset (1936).</li>
              <li>[6] Google. Neural Network Training.</li>
              <li>[7] Google. Overfitting.</li>
            </ul>`,
          takeaways: [
            'Machine learning learns relationships from data instead of a rule for every situation.',
            'Training adjusts weights so the loss, the gap between a prediction and the expected result, gets smaller.',
            'A model can overfit: strong results on training examples do not guarantee useful predictions on unfamiliar ones.'
          ],
          activity: 'neuron'
        },
        {
          id: 'foundations-3',
          title: 'How Chatbots Work',
          minutes: 7,
          body: `
            <p>You type a question and a chatbot answers in seconds. That reply is generated. It is not pulled from a stored list of answers.</p>
            <h3>How students use chatbots</h3>
            <aside class="l-pair" aria-label="AI in student life">
              <p class="l-k">AI in student life</p>
              <div class="l-pair-grid">
                <div>
                  <p class="l-pair-n">57%</p>
                  <p>of U.S. teenagers have used AI chatbots to find information.</p>
                  <div class="l-pair-bar" aria-hidden="true"><i style="width:57%"></i></div>
                </div>
                <div>
                  <p class="l-pair-n">54%</p>
                  <p>have used them for schoolwork.</p>
                  <div class="l-pair-bar" aria-hidden="true"><i style="width:54%"></i></div>
                </div>
              </div>
              <p class="l-pair-src">Pew Research Center, 2026 · Survey of 1,458 teenagers [8]</p>
            </aside>
            <h3>Large language models</h3>
            <p>Many chatbots run on large language models (LLMs). An LLM learns patterns in language from large collections of text, then generates a reply to a question it has not been handed as a finished answer. [9]</p>
            <h3>Tokens</h3>
            <p>The model reads text as tokens: a word, part of a word, or a punctuation mark.</p>
            <aside class="l-tok">
              <p class="l-k">From text to tokens</p>
              <p class="l-tok-title">Learning is powerful.</p>
              <p class="l-pills" aria-hidden="true"><span>Learn</span><span class="lime">ing</span><span>is</span><span class="lime">powerful</span><span>.</span></p>
              <p class="l-tok-note">Illustrative token boundaries. Actual tokenization depends on the model.</p>
            </aside>
            <p class="l-eq">100 tokens ≈ 75 words</p>
            <p>OpenAI estimates that 100 tokens are about 75 English words. The exact count depends on the text and the model. [10]</p>
            <h3>Predict, then repeat</h3>
            <p>A typical autoregressive model estimates which token could come next, picks one, adds it, and does that again. [9]</p>
            <figure class="l-gen">
              <div class="l-gen-row">
                <p class="l-gen-box sage">Prompt</p>
                <span class="l-gen-arrow" aria-hidden="true">→</span>
                <p class="l-gen-box forest">Language model</p>
                <span class="l-gen-arrow" aria-hidden="true">→</span>
                <p class="l-gen-box lime">Next token</p>
              </div>
              <p class="l-gen-back"><span>Append token and repeat</span></p>
            </figure>
            <h3>Context</h3>
            <p>The same word can mean different things. The words around it decide which meaning fits.</p>
            <aside class="l-bank">
              <p class="l-k">Same word, different meaning</p>
              <p>She deposited money at the <b>bank</b>.</p>
              <p>He sat on the river <b>bank</b>.</p>
              <p class="l-bank-note">The surrounding words help establish which meaning is appropriate.</p>
            </aside>
            <p>Models use attention to weigh how tokens relate to each other. Context can include earlier messages, your instructions, and information from other tools. [9][11]</p>
            <h3>Temperature</h3>
            <p>Temperature controls how the next token is chosen. A lower setting favors the likely choice. A higher setting allows more variation. Neither setting makes the answer true. [11]</p>
            <section class="l-lab">
              <p class="l-k">Interactive experiment</p>
              <h3>Next-token experiment</h3>
              <p>Change the context and the temperature, and watch which next-token probabilities move.</p>
              <div id="labSlot" class="l-lab-slot"></div>
              <p class="l-fit-note">The probabilities in this activity are illustrative and do not represent the output of a real language model.</p>
            </section>
            <h3>Fluency and facts</h3>
            <p>Writing a natural sentence and checking a fact are different jobs. A chatbot can sound sure and still be wrong.</p>
            <h3>Sources &amp; further reading</h3>
            <ul class="l-sources l-sources-named">
              <li>[8] Pew Research Center. How Teens Use and View AI.</li>
              <li>[9] Google. What's a Large Language Model?</li>
              <li>[10] OpenAI. Understanding and Counting Tokens.</li>
              <li>[11] Google Cloud. Generative AI Glossary.</li>
            </ul>`,
          takeaways: [
            'A chatbot generates a response one token at a time, then repeats.',
            'Temperature changes how predictable the next token is. It does not make an answer true.',
            'Natural-sounding language is not the same as information that has been checked.'
          ],
          activity: 'nextWord'
        },
        {
          id: 'foundations-4',
          title: 'What AI Gets Wrong',
          minutes: 6,
          body: `
            <p>A chatbot can hand you an author, a date, and a title that look real. Search for the article, and it does not exist.</p>
            <h3>Hallucinations</h3>
            <p>A hallucination is incorrect or invented information presented as fact: a source that does not exist, a wrong date, a made-up quotation, or an explanation that does not hold. [12]</p>
            <h3>Invented citations</h3>
            <p>In 2023, researchers checked 636 references in 84 AI-generated literature reviews, covering 42 topics.</p>
            <aside class="l-spot">
              <p class="l-k">Research spotlight · 2023</p>
              <p class="l-spot-title">Can you trust AI-generated citations?</p>
              <div class="l-spot-grid">
                <div>
                  <p class="l-spot-n">55%</p>
                  <p>Fabricated references from GPT-3.5</p>
                  <div class="l-spot-bar" aria-hidden="true"><i style="width:55%"></i></div>
                </div>
                <div>
                  <p class="l-spot-n">18%</p>
                  <p>Fabricated references from GPT-4</p>
                  <div class="l-spot-bar" aria-hidden="true"><i style="width:18%"></i></div>
                </div>
              </div>
              <p>Researchers examined 636 references across 84 generated literature reviews.</p>
              <p class="l-spot-src">Walters &amp; Wilder, Scientific Reports, 2023. Results apply to the models and conditions studied.</p>
            </aside>
            <p>GPT-4 invented fewer references than GPT-3.5, and still invented some. Those numbers describe the models and the test in that 2023 study, not every system in use now. [13]</p>
            <h3>Why the mistakes happen</h3>
            <p>As in the last lesson, these models build text by predicting tokens. A sentence can sound right without anyone checking it.</p>
            <p>OpenAI research published in 2025 also found that some training and scoring methods push models to guess instead of saying they are unsure. [14]</p>
            <h3>Three limits</h3>
            <div class="l-ways">
              <article class="l-way">
                <span class="l-way-ic" aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M7 3.5h7l4 4V20a1.5 1.5 0 0 1-1.5 1.5h-9.5A1.5 1.5 0 0 1 5.5 20V5A1.5 1.5 0 0 1 7 3.5Z"/><path d="M14 3.5V8h4.5M8 12h8M8 16h5"/></svg></span>
                <div><h4>Incomplete information</h4><p>The model may not have the recent or specialized facts the question needs.</p></div>
              </article>
              <article class="l-way">
                <span class="l-way-ic" aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v16"/><path d="M8 7h8"/><path d="M6 7 3.5 14a2.2 2.2 0 0 0 4.2 0Z"/><path d="M18 7l-2.5 7a2.2 2.2 0 0 0 4.2 0Z"/></svg></span>
                <div><h4>Bias</h4><p>The model can repeat unfair patterns from its data or from choices made while it was built.</p></div>
              </article>
              <article class="l-way">
                <span class="l-way-ic lime" aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="6" cy="7" r="2"/><circle cx="18" cy="7" r="2"/><circle cx="12" cy="17" r="2"/><path d="M8 8.2 10.6 15.2M16 8.2 13.4 15.2"/></svg></span>
                <div><h4>Reasoning errors</h4><p>The steps can look logical and still land on the wrong conclusion. [12]</p></div>
              </article>
            </div>
            <h3>Confidence</h3>
            <div class="l-conf">
              <article class="l-conf-bad">
                <p class="l-k">Confident but incorrect</p>
                <p class="l-conf-q">"The capital of Australia is definitely Sydney."</p>
                <p class="l-conf-note"><span aria-hidden="true">⊘</span> Incorrect. The capital is Canberra.</p>
              </article>
              <article class="l-conf-ok">
                <p class="l-k">Acknowledging uncertainty</p>
                <p class="l-conf-q">"I'm not certain. Let's consult a reliable source."</p>
                <p class="l-conf-note"><span aria-hidden="true">◎</span> Avoids presenting a guess as fact.</p>
              </article>
            </div>
            <p>Australia's capital is Canberra. The confident reply is still wrong. A sure tone is not evidence.</p>
            <section class="l-lab">
              <p class="l-k">Interactive experiment</p>
              <h3>Check a reply</h3>
              <p>Read each simulated reply and decide whether it is correct, wrong, or missing support.</p>
              <div id="labSlot" class="l-lab-slot"></div>
            </section>
            <h3>Check it before you use it</h3>
            <p>You are responsible for what you turn in. Open the sources, check the claims that matter, and leave out anything you cannot support.</p>
            <h3>Sources &amp; further reading</h3>
            <ul class="l-sources l-sources-named">
              <li>[12] NIST. Generative AI Risk Management Profile.</li>
              <li>[13] Walters &amp; Wilder. Fabrication and Errors in ChatGPT Citations.</li>
              <li>[14] OpenAI. Why Language Models Hallucinate.</li>
            </ul>`,
          takeaways: [
            'A hallucination is incorrect or invented information presented as fact, including fake sources.',
            'A newer model can invent fewer citations and still invent some. Those results describe the models that were tested.',
            'A confident tone is not evidence that a statement is true.'
          ],
          activity: 'hallucination'
        }
      ],
      quiz: [
        { q: 'Which best describes the AI systems we use today?', options: ['They think and feel like humans', 'Narrow AI that is strong at specific tasks', 'Artificial general intelligence', 'Simple if/then rule lists only'], answer: 1, explain: 'Today\'s tools are strong at specific jobs. They don\'t think like people.' },
        { q: 'In machine learning, what is "training"?', options: ['Typing rules into the program', 'Adjusting weights to reduce mistakes on data', 'Plugging the computer into more power', 'Deleting wrong answers'], answer: 1, explain: 'Training adjusts the weights so the model makes fewer mistakes.' },
        { q: 'At its core, what does a large language model do?', options: ['Searches the internet for facts', 'Predicts the next token of text', 'Stores every answer in a database', 'Understands meaning exactly like a person'], answer: 1, explain: 'It writes by predicting the next token. It isn\'t looking up a stored answer.' },
        { q: 'A chatbot cites a study you can\'t find anywhere. What is the most likely explanation?', options: ['The study is too new to be online', 'The AI hallucinated a plausible-looking source', 'Your search engine is broken', 'It is definitely real'], answer: 1, explain: 'If you can\'t find the study, the chatbot may have invented it.' },
        { q: 'What does a HIGH temperature setting do?', options: ['Makes output more random and creative', 'Makes the computer run hotter', 'Guarantees correct answers', 'Makes answers identical every time'], answer: 0, explain: 'A high setting makes less likely words more likely. It doesn\'t make the answer true.' }
      ]
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'tools',
      title: 'AI Tools & Techniques',
      subtitle: 'Use AI as a study partner, not a shortcut',
      icon: '🛠️',
      color: '#88A895',
      blurb: 'Tour the AI toolbox, master the art of prompting, build smart study routines, and learn how to double-check what AI tells you.',
      lessons: [
        {
          id: 'tools-1',
          title: 'The AI Toolbox',
          minutes: 6,
          body: `
            <p>Revising an essay, fixing a coding error, and designing slides are three different jobs. One AI tool is rarely the best choice for all three.</p>
            <h3>Tools specialize</h3>
            <p>AI tools can write text, analyze information, make images, help with code, or give feedback. Some do one of those jobs. Others combine several in one product. [15]</p>
            <section class="tb-box">
              <p class="l-k">Explore the toolbox</p>
              <div id="labSlot" class="tb-slot"></div>
            </section>
            <h3>Same assignment, different uses</h3>
            <p>Stanford's teaching guidance lists ways AI can support learning: feedback, tutoring, brainstorming, and reflection. The useful question is what the tool is doing for your learning. [16]</p>
            <section class="tb-scene">
              <p class="l-k">Real-world scenario</p>
              <h3>Preparing a biology presentation</h3>
              <ol>
                <li><span aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="11" cy="11" r="6"/><path d="m16 16 4 4"/></svg></span><div><b>Research</b><p>Locate reliable scientific information.</p></div></li>
                <li><span aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M6 16.5V7.5A2.5 2.5 0 0 1 8.5 5h7A2.5 2.5 0 0 1 18 7.5v9"/><path d="M6 16.5h12V19a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1z"/><path d="M9 9h6M9 12h4"/></svg></span><div><b>Understand</b><p>Ask questions about unfamiliar concepts.</p></div></li>
                <li><span aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="5" width="16" height="14" rx="2"/><circle cx="9" cy="10" r="1.4"/><path d="m4 16 4.5-3.5 3 2.5 3-2.5L20 16"/></svg></span><div><b>Illustrate</b><p>Develop an explanatory visual, if permitted.</p></div></li>
                <li><span aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8"/><path d="m8.2 12.2 2.4 2.4 5-5.2"/></svg></span><div><b>Evaluate</b><p>Verify the information and present your own understanding.</p></div></li>
              </ol>
            </section>
            <h3>Before you open a tool</h3>
            <p>UNESCO's guidance for schools stresses age-appropriate use, privacy, and keeping people in charge of educational decisions. [17]</p>
            <p>Check four things:</p>
            <ul class="tb-asks">
              <li><span aria-hidden="true"></span>Is this tool appropriate for the task?</li>
              <li><span aria-hidden="true"></span>Does my teacher allow it?</li>
              <li><span aria-hidden="true"></span>Can I protect my personal information?</li>
              <li><span aria-hidden="true"></span>Can I verify the result independently?</li>
            </ul>
            <section class="tb-chal" id="tbChallenge">
              <p class="l-k">Interactive challenge</p>
              <h3>Choose the right tool</h3>
              <p class="tb-chal-lead">Read each scenario and pick the kind of help that fits. Some of them do not need AI.</p>
              <div class="tb-chal-meta">
                <p>Scenario <b data-tb="n">1</b> of 6</p>
                <div class="tb-dots" data-tb="dots"></div>
              </div>
              <p class="tb-prompt" data-tb="prompt"></p>
              <div class="tb-opts" data-tb="opts"></div>
              <p class="tb-fb" data-tb="fb" hidden></p>
            </section>
            <h3>When not to use a tool</h3>
            <p>A calculator, a textbook, a search, or a question for your teacher can be the better move. Not using AI is a real option.</p>
            <h3 class="tb-src-h">Sources &amp; further reading</h3>
            <ul class="l-sources l-sources-named tb-src">
              <li>[15] Stanford — AI Tools in Teaching and Learning</li>
              <li>[16] Stanford — Exploring the Pedagogical Uses of AI Chatbots</li>
              <li>[17] UNESCO — Guidance for Generative AI in Education and Research</li>
            </ul>`,
          takeaways: [
            'Different AI tools do different jobs. Match the tool to the task.',
            'Every type has a limitation. Check the result, your teacher\'s rules, and your privacy.',
            'Choosing not to use AI can be the right decision.'
          ],
          activity: 'toolTypes'
        },
        {
          id: 'tools-2',
          title: 'Prompt Crafting',
          minutes: 8,
          body: `
            <p>A prompt is what you give the model: an instruction, a question, or the background it needs. Clearer instructions and relevant context usually produce a more useful reply. [18]</p>
            <h3>Specific prompts</h3>
            <div class="pr-pair">
              <article class="pr-card">
                <p class="pr-card-k">Vague prompt</p>
                <p>"Help me study biology."</p>
              </article>
              <article class="pr-card pr-card-strong">
                <p class="pr-card-k">Specific prompt</p>
                <p>"Help me prepare for a 10th-grade biology test on photosynthesis. Ask me three practice questions, one at a time, and wait for my answers before giving feedback."</p>
              </article>
            </div>
            <p>The specific prompt names the topic, the goal, and how the conversation should go.</p>
            <h3>Five useful parts</h3>
            <ul>
              <li><strong>Task:</strong> What should the AI accomplish?</li>
              <li><strong>Context:</strong> What background information does it need?</li>
              <li><strong>Role:</strong> What approach should it take?</li>
              <li><strong>Format:</strong> How should the response be organized?</li>
              <li><strong>Constraints:</strong> What requirements should it follow?</li>
            </ul>
            <p>You do not need all five every time. Use the parts that change the result. [18][19]</p>
            <h3>Build a prompt</h3>
            <p>Put in the instructions, context, and limits that match what you are trying to learn.</p>
            <p>A clearer prompt can improve a reply. It does not make the reply correct. You still have to check it.</p>
            <section class="pr-box">
              <p class="l-k">Interactive prompt studio</p>
              <div id="labSlot" class="pr-slot"></div>
            </section>
            <h3>Prompt format</h3>
            <aside class="pr-spot">
              <p class="l-k">Research spotlight</p>
              <div class="pr-spot-top">
                <p class="pr-spot-n">76</p>
                <div>
                  <p class="pr-spot-unit">percentage points</p>
                  <p class="pr-spot-sub">Maximum observed accuracy difference</p>
                </div>
              </div>
              <p>In a 2024 study presented at the International Conference on Learning Representations, researchers observed accuracy differences of up to 76 percentage points when testing different prompt formats with LLaMA-2-13B in few-shot experiments.</p>
              <p class="pr-spot-src">Sclar et al., ICLR 2024 · Specific experimental conditions [21]</p>
            </aside>
            <p>That gap showed up in tests with LLaMA-2-13B under those conditions. It is not a promise that the same format will help every model. [21]</p>
            <h3>Examples in the prompt</h3>
            <p><strong>Zero-shot prompting</strong> asks for a task and gives no examples.</p>
            <p><strong>Few-shot prompting</strong> includes a few examples of the reply you want.</p>
            <p>The examples show the pattern for this conversation. They do not retrain the model. [20]</p>
            <h3>Revise the prompt</h3>
            <p>If the explanation is too hard, ask for a simpler example. If something is missing, say what you need. If you are studying, ask for a hint instead of the finished answer. [18]</p>
            <figure class="pr-flow" aria-label="Prompting is a process">
              <figcaption>Prompting is a process</figcaption>
              <div class="pr-flow-row">
                <p class="pr-step forest">Write</p>
                <span aria-hidden="true">→</span>
                <p class="pr-step sage">Evaluate</p>
                <span aria-hidden="true">→</span>
                <p class="pr-step forest">Refine</p>
                <span aria-hidden="true">→</span>
                <p class="pr-step sage">Repeat</p>
              </div>
              <p class="pr-flow-back" aria-hidden="true"><span></span></p>
            </figure>
            <h3 class="tb-src-h">Sources &amp; further reading</h3>
            <ul class="l-sources l-sources-named tb-src">
              <li>[18] Google — Prompt design strategies</li>
              <li>[19] Google — Components of a prompt</li>
              <li>[20] Brown et al. — Language Models are Few-Shot Learners</li>
              <li>[21] Sclar et al. — Quantifying Language Models' Sensitivity to Spurious Features in Prompt Design, ICLR 2024</li>
            </ul>`,
          takeaways: [
            'A prompt is the instruction, question, and context you give an AI.',
            'Task, context, role, format, and constraints make a prompt more specific.',
            'A stronger prompt can improve a response. You still have to check it.'
          ],
          activity: 'promptLab'
        },
        {
          id: 'tools-3',
          title: 'Your AI Study Coach',
          minutes: 7,
          body: `
            <p>Getting the answer from a chatbot is fast. Remembering the method on the next test is a different problem.</p>
            <h3 class="sc-h">The math study</h3>
            <aside class="sc-spot">
              <p class="l-k">Research spotlight · 2025</p>
              <p class="sc-big">Nearly 1,000</p>
              <p class="sc-sub">High school students participated in an experiment on AI-assisted mathematics learning.</p>
              <div class="sc-stats">
                <div>
                  <p class="sc-stat">+48%</p>
                  <p>Practice performance with a standard GPT-4 chatbot.</p>
                </div>
                <div>
                  <p class="sc-stat">−17%</p>
                  <p>Exam performance once that chatbot was removed.</p>
                </div>
              </div>
              <p>A tutor designed for learning mostly avoided the later drop. The result describes these students, these tools, and this study. [22]</p>
              <p class="sc-src">Bastani et al., PNAS, 2025. Findings reflect the particular students, tools, and conditions studied.</p>
            </aside>
            <h3 class="sc-h">Retrieval and spacing</h3>
            <p>A 2013 review of ten study techniques rated practice testing and distributed practice among the strongest. [23]</p>
            <div class="sc-habits">
              <article class="sc-habit">
                <h4><span aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12a8 8 0 1 1-2.2-5.5"/><path d="M20 4.5V9h-4.5"/></svg></span>Retrieval practice</h4>
                <p>Close your notes and try to recall what you studied. Have AI quiz you one question at a time, and answer before you see the feedback.</p>
                <p class="sc-ex">Ask AI to quiz you without revealing the answers.</p>
              </article>
              <article class="sc-habit">
                <h4><span aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="5" width="16" height="15" rx="2"/><path d="M8 3.5v4M16 3.5v4M4 10h16"/></svg></span>Spaced practice</h4>
                <p>Short sessions across several days usually beat one long session the night before. AI can draft a schedule. You still have to use it.</p>
                <p class="sc-ex">Ask AI to help organize a realistic study schedule.</p>
              </article>
            </div>
            <h3 class="sc-h">Two requests</h3>
            <section class="sc-compare" id="scCompare">
              <div class="sc-compare-top">
                <p class="l-k">Compare the approaches</p>
                <p class="sc-eq-label">2x + 7 = 15</p>
              </div>
              <div class="sc-modes" role="tablist" aria-label="Prompt style">
                <button type="button" data-mode="answer" aria-pressed="false">Give me the answer</button>
                <button type="button" data-mode="guide" aria-pressed="true">Guide me</button>
              </div>
              <div class="sc-bubble">
                <p class="sc-who">Student</p>
                <p data-student></p>
              </div>
              <div class="sc-bubble">
                <p class="sc-who">Simulated AI response</p>
                <p data-ai></p>
              </div>
              <p class="sc-think" data-note></p>
              <p class="sc-fine">Authored examples, not live chatbot responses.</p>
            </section>
            <h3 class="sc-h">Study with AI</h3>
            <p>Ask for another explanation when a concept is not clicking. Ask for feedback on an essay instead of a rewrite. Generate practice questions and answer them yourself. [16]</p>
            <p>Check explanations against your class materials, and follow your teacher's AI rules.</p>
            <figure class="sc-flow" aria-label="A better way to study with AI">
              <figcaption>A better way to study with AI</figcaption>
              <div class="sc-flow-row">
                <p><span>1</span>Attempt</p>
                <span class="sc-arrow" aria-hidden="true">→</span>
                <p><span>2</span>Ask</p>
                <span class="sc-arrow" aria-hidden="true">→</span>
                <p><span>3</span>Review</p>
                <span class="sc-arrow" aria-hidden="true">→</span>
                <p><span>4</span>Retry</p>
              </div>
            </figure>
            <section class="sc-box">
              <p class="l-k">Practice</p>
              <div id="labSlot" class="sc-slot"></div>
            </section>
            <h3 class="tb-src-h">Sources &amp; further reading</h3>
            <ul class="l-sources l-sources-named tb-src">
              <li>[16] Stanford — Exploring the Pedagogical Uses of AI Chatbots</li>
              <li>[22] Bastani et al. — Generative AI Without Guardrails Can Harm Learning</li>
              <li>[23] Dunlosky et al. — Improving Students' Learning With Effective Learning Techniques</li>
            </ul>`,
          takeaways: [
            'Getting an answer from AI is not the same as learning it.',
            'Retrieval practice and spaced practice keep you doing the work.',
            'Ask for a hint, then solve the next problem yourself.'
          ],
          activity: 'studyCards'
        },
        {
          id: 'tools-4',
          title: 'Verify, Then Trust',
          minutes: 6,
          body: `
            <p>A chatbot can hand you a statistic, a quotation, or a date in seconds. A real source can still be misread or pulled out of context.</p>
            <h3 class="sc-h">SIFT</h3>
            <p>In 2019, Mike Caulfield published SIFT, four moves for checking information online. The same moves work on AI replies. [24][25]</p>
            <section class="vf-sift">
              <article><span>S</span><div><h4>Stop</h4><p>Pause before you use or share a claim, especially a surprising number or an unfamiliar source.</p></div></article>
              <article><span>I</span><div><h4>Investigate the source</h4><p>Look up who is behind it: their expertise, their record, and what they stand to gain.</p></div></article>
              <article><span>F</span><div><h4>Find better coverage</h4><p>Search for other sources on the same claim. One article, or one AI reply, is a thin picture.</p></div></article>
              <article><span>T</span><div><h4>Trace to the original context</h4><p>Open the original study, quote, or document. Check that the claim matches what it actually says.</p></div></article>
              <p class="vf-adapt">Adapted from Mike Caulfield's SIFT (2019), CC BY 4.0.</p>
            </section>
            <h3 class="sc-h">Lateral reading</h3>
            <p>Fact-checkers often leave the page and open other tabs. That habit is called lateral reading.</p>
            <figure class="vf-lat" aria-label="Lateral reading">
              <div class="vf-claim-bar"><span class="vf-dot"></span><span class="vf-dot lime"></span>Original AI claim</div>
              <svg viewBox="0 0 300 40" preserveAspectRatio="none" aria-hidden="true"><path d="M150 0 V14 M50 14 H250 M50 14 V40 M150 14 V40 M250 14 V40" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>
              <div class="vf-branches">
                <p>Source reputation</p>
                <p>Independent report</p>
                <p class="vf-on">Original study</p>
              </div>
              <figcaption>Lateral reading: investigate information across independent sources.</figcaption>
            </figure>
            <aside class="vf-spot">
              <p class="l-k">Research spotlight</p>
              <p class="vf-big">2,278 students</p>
              <p>In a 2023 study of 2,278 Canadian middle and high school students, those who were taught lateral reading became more likely to use it when judging online information. [26]</p>
              <p class="vf-src">Brodsky et al., AERA Open, 2023.</p>
            </aside>
            <h3 class="sc-h">Misreading a real study</h3>
            <p>The math study from the last lesson found a 48% gain during practice with a standard chatbot, then scores 17% lower on an exam without it, compared with students who never used that chatbot. [22]</p>
            <p>Someone could cite that paper and say AI raises exam scores by 48%. The paper is real. That is not what it found.</p>
            <p>Opening the citation is step one. Reading what the study measured is step two.</p>
            <h3 class="sc-h">Check the claim</h3>
            <p>Read a simulated AI reply, open the evidence, and decide whether the claim matches the research.</p>
            <section class="sc-box vf-box">
              <p class="l-k">Interactive verification lab</p>
              <div id="labSlot" class="sc-slot"></div>
            </section>
            <h3 class="sc-h">Before you cite</h3>
            <p>For schoolwork, open the sources and compare the important claims with material you trust. If you cannot verify a claim, leave it out or say you are unsure.</p>
            <h3 class="tb-src-h">Sources &amp; further reading</h3>
            <ul class="l-sources l-sources-named tb-src">
              <li>[22] Bastani et al. — Generative AI Without Guardrails Can Harm Learning</li>
              <li>[24] Caulfield — SIFT (The Four Moves)</li>
              <li>[25] Princeton University — Media Literacy: SIFT</li>
              <li>[26] Brodsky et al. — Lateral Reading Strategies</li>
            </ul>`,
          takeaways: [
            'SIFT: Stop, Investigate the source, Find better coverage, Trace to the original context.',
            'Lateral reading means checking other sources, not only the first page.',
            'A real source can still be quoted in a misleading way.'
          ],
          activity: 'sift'
        }
      ],
      quiz: [
        { q: 'Which prompt is strongest?', options: ['"Help with history"', '"Act as a history tutor. I\'m in 10th grade. Explain the causes of WWI in 5 bullets, under 120 words."', '"Tell me everything about WWI"', '"history wwi"'], answer: 1, explain: 'It names a role, your grade, the task, a format, and a length limit.' },
        { q: 'What does the "C" in R-T-C-F-C stand for (first C)?', options: ['Copy', 'Context', 'Computer', 'Correct'], answer: 1, explain: 'Role, Task, Context, Format, Constraints. The first C is Context.' },
        { q: 'Which is the best use of AI for studying?', options: ['Having it write your essay', 'Asking it to quiz you and grade your answers', 'Copying its answers on a take-home test', 'Letting it do all your problem sets'], answer: 1, explain: 'A quiz makes you do the thinking and shows what you don\'t know yet.' },
        { q: 'In SIFT, what does the "T" mean?', options: ['Trust the AI', 'Trace claims back to the original source', 'Type faster', 'Translate the answer'], answer: 1, explain: 'Trace the claim back to the original source.' },
        { q: 'An AI gives you a citation. What should you do before using it?', options: ['Use it because it sounds official', 'Find and open the real source to confirm it exists and says that', 'Ask the AI if it is sure', 'Change the year'], answer: 1, explain: 'Open the real source. Asking the chatbot if it\'s sure doesn\'t check anything.' }
      ]
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'ethics',
      title: 'Ethical AI Use',
      subtitle: 'Be honest, fair, safe, and smart',
      icon: '🛡️',
      color: '#5E8A74',
      blurb: 'Use AI with integrity: know the line on academic honesty, spot bias, protect your privacy, and give credit where it is due.',
      lessons: [
        {
          id: 'ethics-1',
          title: 'Academic Integrity',
          minutes: 6,
          body: `
            <p>Using AI on schoolwork is not automatically cheating. Help with an idea is different from turning in work that is not yours.</p>
            <h3 class="sc-h">Six values</h3>
            <p>The International Center for Academic Integrity names six values: honesty, trust, fairness, respect, responsibility, and courage. [27]</p>
            <figure class="ig-ring" aria-label="Six fundamental values of academic integrity">
              <div class="ig-ring-box">
                <svg viewBox="0 0 100 100" aria-hidden="true">
                  <line x1="50" y1="50" x2="50" y2="13"/><line x1="50" y1="50" x2="84" y2="28"/><line x1="50" y1="50" x2="84" y2="72"/>
                  <line x1="50" y1="50" x2="50" y2="87"/><line x1="50" y1="50" x2="16" y2="72"/><line x1="50" y1="50" x2="16" y2="28"/>
                </svg>
                <p class="ig-core">Academic Integrity</p>
                <p class="ig-node lime" style="left:50%;top:13%">Honesty</p>
                <p class="ig-node sage" style="left:84%;top:28%">Trust</p>
                <p class="ig-node lime" style="left:84%;top:72%">Fairness</p>
                <p class="ig-node sage" style="left:50%;top:87%">Respect</p>
                <p class="ig-node lime" style="left:16%;top:72%">Responsibility</p>
                <p class="ig-node sage" style="left:16%;top:28%">Courage</p>
              </div>
              <figcaption>Original illustration based on ICAI's six fundamental values.</figcaption>
            </figure>
            <h3 class="sc-h">Two uses of AI</h3>
            <p>One student uses AI to list possible essay topics, then builds the argument and writes the draft. Another generates the whole essay and turns it in.</p>
            <p>Both used AI. The second one replaced the work. Whether either use is allowed still depends on the teacher's instructions.</p>
            <div class="ig-split">
              <article class="ig-help">
                <h4><span aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v18H6.5A2.5 2.5 0 0 1 4 17.5v-13A2.5 2.5 0 0 1 6.5 2z"/></svg></span>Supporting learning</h4>
                <p>Asking for an explanation, practicing a concept, or getting feedback the assignment allows.</p>
              </article>
              <article class="ig-bad">
                <h4><span aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h3"/></svg></span>Replacing your work</h4>
                <p>Turning in generated work as your own, or getting help the assignment bans.</p>
              </article>
            </div>
            <h3 class="sc-h">Rules change by class</h3>
            <p>One teacher may allow grammar help and ban generated paragraphs. Another may allow AI on a project and ban it on a test. Stanford notes that AI rules can differ from course to course. [28]</p>
            <p>Read the instructions for the assignment in front of you. If they are unclear, ask before you use a tool.</p>
            <aside class="vf-spot ig-spot">
              <p class="l-k">Research spotlight · 2026</p>
              <p class="ig-pct">59%</p>
              <div class="ig-bar" aria-hidden="true"><i></i></div>
              <p>In a February 2026 report, Pew Research Center found that 59% of U.S. teenagers believed students at their school used AI to cheat at least somewhat often. [8]</p>
              <p class="vf-src">Pew Research Center. Measures perceptions, not verified cheating incidents.</p>
            </aside>
            <h3 class="sc-h">Say what the tool did</h3>
            <p>If your teacher requires disclosure, name the tool and what it helped with. [29]</p>
            <aside class="ig-ex">
              <p class="l-k">Example disclosure</p>
              <blockquote>"I used ChatGPT to brainstorm possible research topics. I selected the final topic, conducted the research, and wrote the essay independently."</blockquote>
              <p>Illustrative example. Your actual disclosure must accurately describe the assistance received.</p>
            </aside>
            <p>Saying you used AI does not make a banned use allowed.</p>
            <section class="sc-box ig-box">
              <p class="l-k">Interactive ethics lab</p>
              <div id="labSlot" class="sc-slot"></div>
            </section>
            <h3 class="tb-src-h">Sources &amp; further reading</h3>
            <ul class="l-sources l-sources-named tb-src">
              <li>[8] Pew Research Center — How Teens Use and View AI</li>
              <li>[27] ICAI — Fundamental Values of Academic Integrity</li>
              <li>[28] Stanford — Academic Honesty and Stanford's Honor Code</li>
              <li>[29] MIT — Transparency &amp; Purpose</li>
            </ul>`,
          takeaways: [
            'Academic integrity means your work shows your own effort and any help you received.',
            'The same AI use can be allowed in one class and prohibited in another.',
            'When disclosure is required, describe what the tool actually did.'
          ],
          activity: 'integrity'
        },
        {
          id: 'ethics-2',
          title: 'Bias & Fairness',
          minutes: 7,
          body: `
            <p>An AI system can make a huge number of decisions and still treat people unfairly. The data it learns from, and the choices made while it is built, change who it works for.</p>
            <h3 class="sc-h">Three places bias enters</h3>
            <div class="bf-stages">
              <article>
                <span aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6"/><path d="M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6"/></svg></span>
                <div><h4>Training data</h4><p>Some groups or situations barely appear in the examples. A model trained mostly on daylight photos may struggle with photos taken at night.</p></div>
              </article>
              <article>
                <span aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="3"/><path d="M6 19c.6-3 2.8-4.5 6-4.5S17.4 16 18 19"/><path d="M17 5.5 18.5 7 21 4.5"/></svg></span>
                <div><h4>Human decisions</h4><p>Developers choose which information matters, what to predict, and how to score the model. Those choices can bake in unfair assumptions.</p></div>
              </article>
              <article>
                <span aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8"/><path d="M4 12h16M12 4c2.2 2.4 3.3 5.1 3.3 8S14.2 17.6 12 20c-2.2-2.4-3.3-5.1-3.3-8S9.8 6.4 12 4Z"/></svg></span>
                <div><h4>Real-world use</h4><p>The system may meet people or conditions it was not built for. [32]</p></div>
              </article>
            </div>
            <figure class="bf-flow" aria-label="From data to decisions">
              <p class="l-k">From data to decisions</p>
              <div class="bf-flow-row">
                <div><div class="bf-mini" aria-hidden="true"><i></i><i></i><i></i><i></i><i class="lime"></i><i></i><i class="lime"></i><i></i></div><p>Uneven data</p></div>
                <span aria-hidden="true">→</span>
                <div><div class="bf-model" aria-hidden="true"><svg viewBox="0 0 64 40"><circle cx="10" cy="8" r="3"/><circle cx="10" cy="20" r="3"/><circle cx="10" cy="32" r="3"/><circle cx="32" cy="14" r="3"/><circle cx="32" cy="26" r="3"/><circle cx="54" cy="20" r="3"/><path d="M13 8h16M13 20h16M13 32h16M35 14h16M35 26h16"/></svg></div><p>AI model</p></div>
                <span aria-hidden="true">→</span>
                <div><div class="bf-err" aria-hidden="true"><span class="ok">✓</span><span class="bad">✕</span></div><p>Possible errors</p></div>
              </div>
              <p class="bf-key"><i></i> Well represented <i class="lime"></i> Underrepresented</p>
              <figcaption>Conceptual illustration. Uneven training data can contribute to unequal performance, but it is not the only cause.</figcaption>
            </figure>
            <h3 class="sc-h">Gender Shades</h3>
            <p>In 2018, Joy Buolamwini and Timnit Gebru tested three commercial systems that classified gender from facial images. Performance was not even.</p>
            <aside class="vf-spot bf-spot">
              <p class="l-k">Research spotlight · 2018</p>
              <p class="bf-study">The Gender Shades study</p>
              <div class="bf-stats">
                <div><p class="bf-n">34.7%</p><p>Maximum error rate for darker-skinned female subjects</p></div>
                <div><p class="bf-n">0.8%</p><p>Maximum error rate for lighter-skinned male subjects</p></div>
              </div>
              <p>The error gap is from those three commercial gender-classification systems. [30]</p>
              <p class="vf-src">Historical findings from the specific systems tested in 2018.</p>
            </aside>
            <p>A 2019 NIST evaluation of 189 facial recognition algorithms from 99 developers found that most of them performed differently across demographic groups. [31]</p>
            <h3 class="sc-h">Group accuracy</h3>
            <p>Suppose a test has 90 images from one group and 10 from another. The system gets all 90 of the first group right and 5 of the second. Overall accuracy is still 95%, but accuracy for the smaller group is 50%. [33]</p>
            <section class="sc-box bf-box">
              <p class="l-k">Interactive fairness lab</p>
              <div id="labSlot" class="sc-slot"></div>
            </section>
            <h3 class="sc-h">What developers can change</h3>
            <ul class="bf-habits">
              <li><b>Improve representation</b><span>Collect examples from the people and situations the system will actually meet.</span></li>
              <li><b>Test beyond averages</b><span>Compare results across groups and conditions, not only the overall score.</span></li>
              <li><b>Keep people involved</b><span>When a decision matters, give people a way to review it and challenge a wrong outcome.</span></li>
            </ul>
            <h3 class="tb-src-h">Sources &amp; further reading</h3>
            <ul class="l-sources l-sources-named tb-src">
              <li>[30] Buolamwini &amp; Gebru — Gender Shades</li>
              <li>[31] NIST — Demographic Effects in Face Recognition</li>
              <li>[32] Google — Identifying Bias</li>
              <li>[33] Google — Evaluating for Bias</li>
            </ul>`,
          takeaways: [
            'Bias can enter through training data, design choices, and real-world use.',
            'A high overall accuracy can hide poor results for a smaller group.',
            'Fairness also depends on how a system is tested and who can challenge its decisions.'
          ],
          activity: 'bias'
        },
        {
          id: 'ethics-3',
          title: 'Privacy & Your Data',
          minutes: 6,
          body: `
            <p>A homework screenshot can also include your name, your school, a student ID, or someone else's information.</p>
            <h3 class="sc-h">After you send it</h3>
            <p>A 2025 review of privacy policies from six major AI developers flagged how conversations, personal details, and uploaded files could be collected, kept, and used for training. [35]</p>
            <figure class="pv-flow" aria-label="Possible data-handling pathways">
              <div class="pv-in"><b>Your input</b><span>Text · Images · Files</span></div>
              <span class="pv-arrow" aria-hidden="true">↓</span>
              <div class="pv-svc"><b>AI service</b><span>Processes your information</span></div>
              <svg viewBox="0 0 300 40" preserveAspectRatio="none" aria-hidden="true"><path d="M150 0 V14 M48 14 H252 M48 14 V40 M150 14 V40 M252 14 V40" fill="none" stroke="currentColor" stroke-width="1.6" stroke-dasharray="4 3"/></svg>
              <div class="pv-outs">
                <p class="lime"><b>Response</b><span>Returned to you</span></p>
                <p><b>Data storage</b><span>Policy-dependent</span></p>
                <p><b>Model training</b><span>Policy-dependent</span></p>
              </div>
              <figcaption>Possible data-handling pathways</figcaption>
              <p class="pv-fine">Storage and any later use depend on the provider and your settings. [35][36]</p>
            </figure>
            <h3 class="sc-h">Combined details</h3>
            <figure class="pv-mix" aria-label="Separate details can combine into an identifiable profile">
              <div class="pv-bits"><p>School name</p><p>Full name</p><p>Daily schedule</p><p>Location</p></div>
              <svg viewBox="0 0 300 36" preserveAspectRatio="none" aria-hidden="true"><path d="M74 0 V14 M226 0 V14 M74 14 H226 M150 14 V36" fill="none" stroke="currentColor" stroke-width="1.6" stroke-dasharray="4 3"/></svg>
              <p class="pv-id"><b>An identifiable profile</b><span>More revealing when combined</span></p>
            </figure>
            <p>Do not give a general-purpose AI tool your passwords, financial details, government ID numbers, private medical information, or a location it does not need.</p>
            <aside class="vf-spot pv-spot">
              <p class="l-k">Research spotlight · 2025</p>
              <p class="pv-pct">24%</p>
              <div class="ig-bar pv-bar" aria-hidden="true"><i></i></div>
              <p>Of teenagers who had used AI companions, 24% said they shared personal or private information, including identity, location, or details about their lives. [34]</p>
              <p class="vf-src">Common Sense Media · Survey of 1,060 U.S. teenagers.</p>
            </aside>
            <p>In September 2025, the Federal Trade Commission opened an inquiry into several chatbot companies, including how they use and share information from conversations. [37]</p>
            <h3 class="sc-h">Send only what the task needs</h3>
            <p>For biology help, your grade, the subject, and your goal are useful. Your full name, home address, and student ID are not. That limit is called data minimization.</p>
            <section class="sc-box pv-box">
              <p class="l-k">Interactive privacy lab</p>
              <div id="labSlot" class="sc-slot"></div>
            </section>
            <h3 class="sc-h">Privacy settings</h3>
            <div class="pv-sets">
              <article><span aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="12" r="3"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M18.4 5.6 17 7M7 17l-1.4 1.4"/></svg></span><div><h4>Model training</h4><p>See whether chats can be used to improve models, and whether you can turn that off.</p></div></article>
              <article><span aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="12" r="8"/><path d="M12 8v5l3 2"/></svg></span><div><h4>Data retention</h4><p>Find out how long the service may keep your information after the chat ends.</p></div></article>
              <article><span aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M12 3 5 6v5c0 4.2 2.8 7.2 7 8.5 4.2-1.3 7-4.3 7-8.5V6z"/></svg></span><div><h4>Memory and personalization</h4><p>See what the service remembers about you, and how to change it.</p></div></article>
            </div>
            <aside class="pv-note"><p>ChatGPT lets you turn off using chats to improve models. That does not delete chats you already had. Other platforms use different switches. [36]</p></aside>
            <h3 class="sc-h">Other people's information</h3>
            <p>A friend's message, a classmate's assignment, or a photo of someone else is not yours to upload. Get permission, and remove details they did not agree to share.</p>
            <h3 class="tb-src-h">Sources &amp; further reading</h3>
            <ul class="l-sources l-sources-named tb-src">
              <li>[34] Common Sense Media — Talk, Trust, and Trade-Offs</li>
              <li>[35] Stanford — User Privacy and Large Language Models</li>
              <li>[36] OpenAI — Data Controls in ChatGPT</li>
              <li>[37] FTC — AI Chatbot Inquiry</li>
            </ul>`,
          takeaways: [
            'What you send may be stored or used to improve a model, depending on the service.',
            'Share the details a task needs, and leave out names, IDs, and addresses.',
            'Other people\'s messages and photos are not yours to upload.'
          ],
          activity: 'privacy'
        },
        {
          id: 'ethics-4',
          title: 'Truth, Deepfakes & Giving Credit',
          minutes: 7,
          body: `
            <p>A file that looks real is not, by itself, proof.</p>
            <h3 class="sc-h">Synthetic media</h3>
            <p>Synthetic media is AI-generated or heavily changed photos, video, or audio. A deepfake imitates a real person's face, voice, or actions. The same tools can support creative work or accessibility, or impersonate someone and mislead people.</p>
            <figure class="df-forms">
              <p class="l-k">Three forms of synthetic media</p>
              <div class="df-forms-row">
                <div>
                  <svg viewBox="0 0 72 72" width="72" height="72" aria-hidden="true"><circle cx="36" cy="28" r="12" fill="none" stroke="#F1EBD9" stroke-width="2"/><path d="M16 60c2.2-12 10-16 20-16s17.8 4 20 16" fill="none" stroke="#F1EBD9" stroke-width="2"/><path d="M36 16a12 12 0 0 1 12 12H36Z" fill="#D8E58B"/></svg>
                  <b>Images</b><span>Generated or altered visuals</span>
                </div>
                <div>
                  <svg viewBox="0 0 88 72" width="88" height="72" aria-hidden="true">${[8, 16, 28, 40, 22, 34, 14].map((h, i) => `<rect x="${8 + i * 12}" y="${36 - h / 2}" width="7" height="${h}" rx="2" fill="${i % 2 ? '#D8E58B' : '#F1EBD9'}"/>`).join('')}</svg>
                  <b>Audio</b><span>Synthetic speech and voices</span>
                </div>
                <div>
                  <svg viewBox="0 0 72 72" width="72" height="72" aria-hidden="true"><rect x="18" y="8" width="40" height="30" rx="6" fill="none" stroke="#88A895" stroke-width="2"/><rect x="10" y="20" width="40" height="30" rx="6" fill="#314940" stroke="#F1EBD9" stroke-width="2"/><circle cx="30" cy="32" r="5" fill="none" stroke="#D8E58B" stroke-width="2"/><path d="M20 46c1.4-6 5-8 10-8s8.6 2 10 8" fill="none" stroke="#D8E58B" stroke-width="2"/></svg>
                  <b>Video</b><span>Artificial or manipulated footage</span>
                </div>
              </div>
              <figcaption>Images, audio, and video.</figcaption>
            </figure>
            <h3 class="sc-h">Detection</h3>
            <p>Across the media types in a 2024 review, people were not reliably better than chance at spotting deepfakes. [38]</p>
            <aside class="vf-spot df-spot">
              <p class="l-k">Research spotlight · 2024</p>
              <p class="df-n">86,155</p>
              <p>Participants across 56 research papers examining human deepfake detection.</p>
              <div class="df-meter"><span>Authentic content correctly identified</span><b>68.1%</b><div class="df-track"><i class="auth"></i></div></div>
              <div class="df-meter"><span>Deepfake content correctly identified</span><b>55.5%</b><div class="df-track"><i class="fake"></i></div></div>
              <p class="vf-src">Diel et al., Computers in Human Behavior Reports, 2024. Results vary across individual studies. [38]</p>
            </aside>
            <p>Odd motion, lighting, or detail can hint at editing. Those clues do not prove a file is generated, and a clean look does not prove it is real.</p>
            <h3 class="sc-h">Trace the file</h3>
            <p>SIFT, from Module 2, works on photos, video, and audio too. Find the original uploader, compare other sources, and see if the same file shows up in a different context. [24]</p>
            <figure class="df-prov" aria-label="Content moves from created, to edited, to published">
              <div class="df-prov-row">
                <div class="df-step"><svg viewBox="0 0 64 48" width="64" height="48" aria-hidden="true"><rect x="2" y="2" width="60" height="44" rx="6" fill="none" stroke="#F1EBD9" stroke-width="2"/><circle cx="18" cy="16" r="5" fill="#D8E58B"/><path d="M6 40 L24 22 L36 34 L46 26 L58 40" fill="none" stroke="#88A895" stroke-width="2"/></svg><b>Created</b><span>Original source</span></div>
                <span class="df-arr" aria-hidden="true">→</span>
                <div class="df-step"><svg viewBox="0 0 64 48" width="64" height="48" aria-hidden="true"><rect x="2" y="2" width="60" height="44" rx="6" fill="none" stroke="#F1EBD9" stroke-width="2"/><circle cx="18" cy="16" r="5" fill="#D8E58B"/><path d="M6 40 L24 22 L36 34 L46 26 L58 40" fill="none" stroke="#88A895" stroke-width="2"/><rect x="28" y="10" width="26" height="22" rx="2" fill="none" stroke="#D8E58B" stroke-width="2" stroke-dasharray="3 2"/></svg><b>Edited</b><span>Changes made</span></div>
                <span class="df-arr" aria-hidden="true">→</span>
                <div class="df-step"><svg viewBox="0 0 64 48" width="64" height="48" aria-hidden="true"><rect x="2" y="2" width="60" height="44" rx="6" fill="none" stroke="#F1EBD9" stroke-width="2"/><circle cx="18" cy="16" r="5" fill="#D8E58B"/><path d="M6 40 L24 22 L36 34 L46 26 L58 40" fill="none" stroke="#88A895" stroke-width="2"/></svg><b>Published</b><span>Shared online</span></div>
              </div>
              <svg class="df-join" viewBox="0 0 300 36" preserveAspectRatio="none" aria-hidden="true"><path d="M46 0 V16 M150 0 V16 M254 0 V16 M46 16 H254 M150 16 V36" fill="none" stroke="currentColor" stroke-width="1.6" stroke-dasharray="4 3"/></svg>
              <p class="df-pill">Content provenance</p>
            </figure>
            <p>Content Credentials can record how a file was created or edited. They do not prove the content is true, and a file with no credentials is not automatically fake. [40]</p>
            <h3 class="sc-h">Voice scams</h3>
            <p>In 2023, the FTC warned that scammers could copy a relative's voice and use it to ask for emergency money. [39]</p>
            <aside class="df-voice">
              <div class="df-voice-h"><span aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M7 3h4l1 4-2.2 1.2a12 12 0 0 0 5.8 5.8L17 12l4 1v4a2 2 0 0 1-2.2 2A16 16 0 0 1 5 5.2 2 2 0 0 1 7 3Z"/></svg></span><div><b>Voice impersonation</b><small>FTC consumer warning [39]</small></div></div>
              <blockquote>“I’m in trouble. I need you to send money right away.”</blockquote>
              <p>If a message you were not expecting asks for money or private information, confirm it through a number you already know.</p>
            </aside>
            <h3 class="sc-h">Credit</h3>
            <div class="df-credits">
              <article><span aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M7 3.5h7l4 4V20a1.5 1.5 0 0 1-1.5 1.5H7A1.5 1.5 0 0 1 5.5 20V5A1.5 1.5 0 0 1 7 3.5Z"/><path d="M14 3.5V8h4"/></svg></span><div><h4>Research findings</h4><p>Cite the original publication.</p></div></article>
              <article><span aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="4" y="5" width="16" height="14" rx="2"/><circle cx="9" cy="10" r="1.4"/><path d="m4 16 4.5-3.5L13 16l2.2-2L20 17"/></svg></span><div><h4>Someone else's creative work</h4><p>Name the creator, and check the license or the permission you need.</p></div></article>
              <article><span aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="m12 3 1.6 4.2L18 9l-4.4 1.8L12 15l-1.6-4.2L6 9l4.4-1.8Z"/><path d="M18 14v4M16 16h4"/></svg></span><div><h4>AI-generated material</h4><p>Name the tool and say what it did.</p></div></article>
            </div>
            <aside class="df-ex">
              <p class="l-k">Example image attribution</p>
              <p><i>Illustration of a Roman marketplace, generated using AI. Not a historical photograph.</i></p>
              <p>Add the tool, model, creation date, and source information when required by your citation style. [41]</p>
            </aside>
            <section class="sc-box df-box">
              <p class="l-k">Final interactive challenge</p>
              <div id="labSlot" class="sc-slot"></div>
            </section>
            <h3 class="tb-src-h">Sources &amp; further reading</h3>
            <ul class="l-sources l-sources-named tb-src">
              <li>[38] Diel et al. — Human Performance in Detecting Deepfakes</li>
              <li>[39] FTC — AI Family Emergency Scams</li>
              <li>[40] C2PA — Content Credentials Explainer</li>
              <li>[41] MLA — Citing Generative AI</li>
            </ul>`,
          takeaways: [
            'People are not reliable deepfake detectors. Follow where a file came from.',
            'Verify an unexpected money request through a contact method you already trust.',
            'Cite other people\'s work, and say when AI helped create an image or a draft.'
          ],
          activity: 'cite'
        }
      ],
      quiz: [
        { q: 'You used AI to brainstorm essay topics. What is the best next step?', options: ['Say nothing', 'Follow your teacher\'s policy and disclose the help', 'Delete your chat history only', 'Submit the AI\'s essay instead'], answer: 1, explain: 'Say how you used it, the way your teacher asked.' },
        { q: 'Why can an AI hiring tool be unfair?', options: ['Computers always prefer men', 'It may learn from historical data that contains human bias', 'It gets tired', 'It cannot read resumes'], answer: 1, explain: 'It can learn unfair patterns that were already in the hiring data.' },
        { q: 'Which is safe to paste into a public chatbot?', options: ['Your home address', 'Your student ID', 'A general question about photosynthesis', 'Your phone number'], answer: 2, explain: 'A general question doesn\'t include personal details.' },
        { q: 'What is a deepfake?', options: ['A very deep neural network', 'Synthetic media that falsely shows someone saying or doing something', 'A type of encryption', 'A fast computer'], answer: 1, explain: 'It\'s fake media that shows a real person saying or doing something they didn\'t.' },
        { q: 'When is it okay to use AI on a graded assignment?', options: ['Always', 'Never in any class', 'When your teacher\'s policy allows it and you follow the rules', 'Only if no one finds out'], answer: 2, explain: 'Use it when your teacher\'s rules allow it. If you\'re unsure, ask.' }
      ]
    }
  ];

  /* lesson = the lesson that teaches the term. */
  const GLOSSARY = [
    { t: 'Artificial Intelligence (AI)', d: 'A field of computer science concerned with creating systems that interpret information and produce useful results, such as predictions, recommendations, decisions, or generated content.', lesson: 'foundations-1' },
    { t: 'Machine Learning (ML)', d: 'An approach to artificial intelligence in which a computer model learns from data to make predictions or generate content.', lesson: 'foundations-2' },
    { t: 'Training Data', d: 'The information supplied to a model so it can learn.', lesson: 'foundations-2' },
    { t: 'Supervised Learning', d: 'Learning from examples with known answers, such as emails labeled as spam or not spam.', lesson: 'foundations-2' },
    { t: 'Unsupervised Learning', d: 'Discovering patterns in data without being given predefined answers.', lesson: 'foundations-2' },
    { t: 'Reinforcement Learning', d: 'Learning which actions to take through rewards received from interacting with an environment.', lesson: 'foundations-2' },
    { t: 'Neural Network', d: 'Connected computational units. The connections have numerical weights that influence how information contributes to a prediction.', lesson: 'foundations-2' },
    { t: 'Weights', d: 'Numbers on the connections in a neural network. Training adjusts them to reduce error.', lesson: 'foundations-2' },
    { t: 'Loss', d: 'A measure of how far a model\'s predictions are from the expected results. Training tries to make it smaller.', lesson: 'foundations-2' },
    { t: 'Model', d: 'A computer system that learns from data to make predictions or generate content.', lesson: 'foundations-2' },
    { t: 'Overfitting', d: 'When a model performs well on its training examples but struggles with unfamiliar ones.', lesson: 'foundations-2' },
    { t: 'Chatbot', d: 'A program that produces an answer after you type a question. Many chatbots are powered by large language models.', lesson: 'foundations-3' },
    { t: 'Large Language Model (LLM)', d: 'A model that learns relationships in language from large collections of data and can generate responses to unfamiliar questions.', lesson: 'foundations-3' },
    { t: 'Token', d: 'A unit of text a language model processes: a word, part of a word, or a punctuation mark.', lesson: 'foundations-3' },
    { t: 'Temperature', d: 'A setting that influences which token is chosen next. Lower settings favor predictable choices. Higher settings allow more variation. Neither guarantees factual accuracy.', lesson: 'foundations-3' },
    { t: 'Attention', d: 'A mechanism language models use to identify relationships between tokens.', lesson: 'foundations-3' },
    { t: 'Context', d: 'The surrounding words, earlier messages, instructions, or other information a model can use when choosing a meaning or a next token.', lesson: 'foundations-3' },
    { t: 'Hallucination', d: 'Incorrect or invented information that an AI system presents as factual, such as a nonexistent source, a wrong date, or a fabricated quotation.', lesson: 'foundations-4' },
    { t: 'Generative AI', d: 'AI that creates new content (text, images, audio, code) rather than only analyzing existing data.', lesson: 'tools-1' },
    { t: 'Prompt', d: 'The instruction or question you give to an AI system.', lesson: 'tools-2' },
    { t: 'Prompt Engineering', d: 'Writing and refining prompts to get better, more useful AI responses.', lesson: 'tools-2' },
    { t: 'SIFT', d: 'A fact-checking method: Stop, Investigate the source, Find better coverage, Trace claims.', lesson: 'tools-4' },
    { t: 'Academic integrity', d: 'Doing your own learning, and being honest about any help you used, including AI, the way your teacher\'s rules require.', lesson: 'ethics-1' },
    { t: 'Bias (in AI)', d: 'Systematic unfairness in an AI system\'s results, often inherited from unbalanced or prejudiced training data.', lesson: 'ethics-2' },
    { t: 'Redact', d: 'To remove or replace personal details, such as swapping a real name for [NAME], before you paste something into an AI tool.', lesson: 'ethics-3' },
    { t: 'Deepfake', d: 'AI-generated or AI-altered image, audio, or video that falsely depicts a real person.', lesson: 'ethics-4' }
  ];

  return { MODULES, GLOSSARY };
})();
