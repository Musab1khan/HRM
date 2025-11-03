import { useTranslation } from 'react-i18next';
import './About.css';

function About() {
  const { t } = useTranslation();

  return (
    <div className="about">
      <h1>{t('appTitle')}</h1>

      <div className="about-content">
        <section className="about-section">
          <h2>Overview</h2>
          <p>
            The Hierarchical Reasoning Model (HRM) is a novel recurrent architecture
            inspired by the hierarchical and multi-timescale processing in the human brain.
            It achieves significant computational depth while maintaining both training
            stability and efficiency.
          </p>
        </section>

        <section className="about-section">
          <h2>Key Features</h2>
          <ul>
            <li><strong>27 Million Parameters</strong> - Efficient model size</li>
            <li><strong>Single Forward Pass</strong> - No explicit supervision of intermediate steps</li>
            <li><strong>Dual Module Architecture</strong>
              <ul>
                <li>High-level module for slow, abstract planning</li>
                <li>Low-level module for rapid, detailed computations</li>
              </ul>
            </li>
            <li><strong>Small Sample Learning</strong> - Achieves exceptional performance with only 1000 training samples</li>
          </ul>
        </section>

        <section className="about-section">
          <h2>Capabilities</h2>
          <div className="capabilities-grid">
            <div className="capability">
              <h3>Sudoku</h3>
              <p>Solves extremely difficult 9x9 Sudoku puzzles with near-perfect accuracy</p>
            </div>
            <div className="capability">
              <h3>Maze Solving</h3>
              <p>Finds optimal paths in large 30x30 mazes</p>
            </div>
            <div className="capability">
              <h3>ARC Intelligence</h3>
              <p>Excels at Abstraction and Reasoning Corpus challenges, a key benchmark for AGI capabilities</p>
            </div>
          </div>
        </section>

        <section className="about-section">
          <h2>Research</h2>
          <p>
            This model operates without pre-training or Chain-of-Thought (CoT) data,
            yet outperforms much larger models with significantly longer context windows.
            These results underscore HRM's potential as a transformative advancement
            toward universal computation and general-purpose reasoning systems.
          </p>
        </section>

        <section className="about-section">
          <h2>Citation</h2>
          <pre className="citation">
{`@misc{wang2025hierarchicalreasoningmodel,
  title={Hierarchical Reasoning Model},
  author={Guan Wang and Jin Li and Yuhao Sun and Xing Chen and
          Changling Liu and Yue Wu and Meng Lu and Sen Song and
          Yasin Abbasi Yadkori},
  year={2025},
  eprint={2506.21734},
  archivePrefix={arXiv},
  primaryClass={cs.AI}
}`}
          </pre>
        </section>

        <section className="about-section">
          <h2>Community</h2>
          <p>
            <a href="https://discord.gg/sapient" target="_blank" rel="noopener noreferrer">
              Join our Discord Community
            </a>
          </p>
          <p>
            <a href="https://github.com/sapientinc/HRM" target="_blank" rel="noopener noreferrer">
              View on GitHub
            </a>
          </p>
        </section>
      </div>
    </div>
  );
}

export default About;
