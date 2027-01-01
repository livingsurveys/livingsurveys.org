# Living Surveys editorial notes

## What the reader needs first

The audience is familiar with the underlying discipline. Begin with a consequential problem and explain why existing techniques leave part of it unresolved. Give the abstract a finding that a reader can use. Reserve the running example for the point where a technical distinction needs a demonstration. A case study in the first sentence obscures the paper’s scope.

Use the [December 31 tabular survey](tabular-representation-learning.mjs) as a worked example of this structure. Its introduction explains why building a training table changes the learning problem. The taxonomy separates the object represented, the context and the supervision. The join example later shows why a symmetric score can recover a ranking yet fail to estimate directional coverage. The conclusion identifies the evidence needed to reuse an index. Adapt these choices to each subject.

## How to revise a survey

1. State the intended audience, central question, scope and contribution relative to earlier surveys. Review the structure and comparison tables of recent peer-reviewed surveys in the field. Select dimensions that expose differences in assumptions, behavior or evidence.
2. Organize the literature into families. Provide an overview and focused comparison tables with citations. Follow each principal method through its input, mechanism, output and limitations in a dedicated paragraph. Relate methods through the decisions on which they differ.
3. Reconcile named contributions against the bibliography and catalog. Count distinct works separately from systems, variants and benchmarks. Check that every row leads to a discussion, every citation resolves to the intended work and every contribution has support at the claimed depth.
4. Explain conflicting findings through differences in workload, evaluation unit, reference, information available at inference and costs. Recompute examples. Attribute measurements to the original experiments. A plausible explanation remains a hypothesis until the evaluation isolates it.
5. Read the paper across sections. Remove repeated summaries, broad claims without conditions and incidental details about maintaining the site. Check the narrative, terminology and arithmetic in both formats. Inspect the actual pages and phone layout, including links from tables to discussions and references.

The [collection procedure](MAINTENANCE.md) and [SQPE procedure](sqpe/docs/SURVEY.md) govern editions and releases. An editorial draft can be reviewed while a published edition remains fixed.
