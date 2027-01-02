import { clusterAgreement } from "@/data/profile";
import Claim from "../Claim";
import LiveFigure from "../figures/LiveFigure";
import { Figure, Note, Row, Section } from "../parts";

export default function Failure({ mix }) {
  return (
    <Section
      id="failure" n={2} title="Failure"
      claim={
        <>
          ARI <Claim source="clusters">0.41</Claim> vs <Claim source="clusters">0.23</Claim>: a language model&rsquo;s hidden states group wrong maths steps by
          source dataset more than by type of mistake. In a second round, on a model&rsquo;s own mistakes, they match my labels at{" "}
          <Claim source="round2">0.10</Claim>, and plain text does at <Claim source="round2">0.03</Claim>. Both are weak.
        </>
      }
    >
      <Row
        notes={
          <Note title="I don’t always agree with myself">
            <p>
              On a third pass I gave <Claim source="labels">88%</Claim> of the steps the same label (kappa{" "}
              <Claim source="labels">0.84</Claim>). For some mistakes the line between types is blurry.
            </p>
          </Note>
        }
      >
        <p>
          ProcessBench marks the first step where a model&rsquo;s maths solution goes wrong. I took{" "}
          <Claim source="processbench">600</Claim> of those steps, recorded how Qwen2.5-1.5B-Instruct represents each one inside, and
          grouped them. Before looking at any groups, I labelled 50 by hand.
        </p>
        <p>Try it. The step below is wrong: which kind of wrong?</p>
      </Row>

      <Row
        notes={
          <Note title="Where the labels came from">
            <p>
              After my second pass, an LLM labelled the same 50 steps separately. My first answers matched it on{" "}
              <Claim source="reviewed">46</Claim>. I looked at the other four again and changed my label each time, which is why the
              final labels always match the LLM&rsquo;s here.
            </p>
          </Note>
        }
      >
        <Figure
          n={5}
          caption={<>A real first-wrong step from <a href="https://huggingface.co/datasets/Qwen/ProcessBench">ProcessBench</a> (Qwen team, Apache 2.0), one of the 50 I labelled.</>}
        >
          <LiveFigure name="quiz" minHeight={620} mix={mix} describe="A maths problem, the steps so far, and the first wrong step, with six types of mistake to choose from." />
        </Figure>
      </Row>

      <Row>
        <h3>The clusters follow the maths, not the mistake</h3>
        <p>
          Here are all 600 steps, placed so that similar ones sit together. Switch the colours between cluster, my label and source
          dataset. The clusters match the dataset (<Claim source="clusters">{clusterAgreement.dataset}</Claim>) better than they match
          my labels (<Claim source="clusters">{clusterAgreement.label}</Claim>), where chance is about{" "}
          <Claim source="clusters">{clusterAgreement.chance.toFixed(2)}</Claim>.
        </p>
      </Row>

      <Row wide>
        <Figure n={6} caption="600 first-wrong steps in layer 7 of Qwen2.5-1.5B-Instruct, flattened to two dimensions with UMAP for viewing. The clustering itself happened in 50 dimensions.">
          <LiveFigure name="explorer" minHeight={620} mix={mix} describe="A map of 600 points that can be recoloured by cluster, my label or source dataset." />
        </Figure>
      </Row>

      <Row
        notes={
          <Note title="Limits">
            <p>
              There are only <Claim source="labels">50</Claim> hand labels, all mine. Clustering the plain text of the steps does almost as well (
              <Claim source="clusters">0.20</Claim>), so this pilot does not show that hidden states group mistakes by type.
            </p>
            <p>
              In round two, Ojesh Dwivedi labelled <Claim source="secondlabels">100</Claim> steps without seeing my answers, and gave the same label to{" "}
              <Claim source="secondlabels">80</Claim>. I matched myself on <Claim source="secondlabels">23</Claim> of 30, and I wanted at least 24.
            </p>
            <p><a href="https://github.com/thearyamaan/failure-type-clusters">Code, labels and results on GitHub</a></p>
          </Note>
        }
      >
        <h3>Round two: a model&rsquo;s own mistakes</h3>
        <p>
          In round one the model was reading other models&rsquo; mistakes, and the topic got in the way. So I let Qwen2.5-1.5B-Instruct make its own, on
          algebra only, and found the first wrong step by restarting each solution just before and just after it. I sorted{" "}
          <Claim source="round2">300</Claim> of those steps. Groups from inside the model matched my labels at <Claim source="round2">0.10</Claim>, and groups
          from the text at <Claim source="round2">0.03</Claim>. Subtracting the step before, which I hoped would help, gave{" "}
          <Claim source="round2">0.05</Claim>. It is written up in <a href="https://github.com/thearyamaan/failure-type-clusters/blob/main/paper.pdf">a four-page paper</a>.
        </p>
      </Row>

      <Row>
        <h3>In progress: a taxonomy of failure</h3>
        <p>
          I&rsquo;m writing a taxonomy of the ways models fail when they answer questions about a document. I&rsquo;m building the test set
          independently, from scratch, and the method is grounded in published literature. It is a working paper, not yet published.
        </p>
      </Row>
    </Section>
  );
}
