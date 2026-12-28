import Link from "next/link";
import Image from "next/image";
import Work from "./Work";
export default function Home() {
  return (
    <>
      <svg width="0" height="0" className="portrait-filter" aria-hidden="true">
        <defs>
          <filter
            id="portrait"
            colorInterpolationFilters="sRGB"
            x="0"
            y="0"
            width="100%"
            height="100%"
          >
            <feColorMatrix
              type="matrix"
              values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0.2126 0.7152 0.0722 0 0"
            />
            <feComponentTransfer result="paper">
              <feFuncA type="linear" slope="5" intercept="-3.91" />
            </feComponentTransfer>
            <feComposite
              in="SourceGraphic"
              in2="paper"
              operator="arithmetic"
              k2="1"
              k3="-1"
            />
          </filter>
        </defs>
      </svg>
      <section>
        <div>
          <h1>
            Miguel <i>Contreras</i>
          </h1>
          <p>
            I’m a third-year undergraduate at UC Berkeley double majoring in
            Computer Science and Data Science with a minor in Education. I’m
            interested in education, machine learning, and software engineering.
          </p>
          <p>
            I spent the last two summers at Amazon Leo. Now at the ECOLE Lab, I
            study how language models and human educators simplify texts for
            younger readers.
          </p>
          <div className="links">
            <a href="mailto:miguel.contreras@berkeley.edu">Email</a>
            <a href="https://github.com/migedude">GitHub</a>
            <a href="https://linkedin.com/in/miguelacontreras">LinkedIn</a>
            <Link href="/coursework">Coursework</Link>
          </div>
        </div>
        <figure>
          <Image
            src="/profile.jpeg"
            unoptimized
            width={447}
            height={559}
            priority
            alt="Miguel Contreras"
          />
        </figure>
      </section>
      <Work>
        <div id="personal" role="region" aria-labelledby="project-title">
          <div className="line">
            <h2 id="project-title">Personal projects</h2>
          </div>
          <div className="project-grid">
            <div>
              <small>Full-stack development</small>
              <h3>Refill!</h3>
              <p>
                I built and deployed a map that helps people find water refill
                stations. Users can add missing stations, upload photos and
                leave reviews so others know what to expect.
              </p>
              <p>
                I also built an activity feed and a leaderboard where friends
                can compare refill counts.
              </p>
              <div className="tools">
                React · TypeScript · AlloyDB · Google Maps
              </div>
            </div>
            <div>
              <small>Computer vision</small>
              <h3>Acne Detection &amp; Cross-Domain Classification</h3>
              <p>
                I trained and compared YOLOv5, Faster R-CNN and DINO-DETR on
                1,450 ACNE04 images to measure how accurately each model located
                acne lesions.
              </p>
              <p>
                To test whether a classifier trained on ACNE04 could recognize
                lesions in DermNet images, I used bounding boxes to extract
                examples with and without lesions.
              </p>
              <div className="tools">Python · PyTorch · YOLOv5</div>
            </div>
          </div>
        </div>
      </Work>
      <article id="about">
        <h2>Beyond the lab</h2>
        <p>
          I grew up in Salinas, California, and I’m the first in my family to
          attend college. I learned English as a second language.
        </p>
        <p>
          With <a href="https://www.berkeleyanova.org/about">ANova</a>, I teach
          computer science to middle and high school students in underserved Bay
          Area communities. Through{" "}
          <a href="https://codebase.studentorg.berkeley.edu/">Codebase</a>, I
          build software for companies and research labs.
        </p>
        <p>
          Outside of school, you’ll usually find me training for my next half
          marathon.
        </p>
      </article>
    </>
  );
}
