1. siRNA Fundamentals & Applications 
RNAi and Small Noncoding RNAs
RNA interference (RNAi) is a conserved biological mechanism in which double-stranded RNA (dsRNA) leads to the sequence-specific silencing of target genes. In essence, RNAi uses small RNA molecules to recognize complementary messenger RNAs (mRNAs) and reduce their expression, usually by promoting mRNA cleavage or translational repression. This pathway has transformed both basic biology and therapeutic development by enabling targeted knockdown of almost any gene of interest.
The small noncoding RNAs that participate in RNAi-related pathways are typically 20–30 nucleotides in length and can be broadly divided into three major classes: Short interfering RNAs (siRNAs); MicroRNAs (miRNAs); Piwi-interacting RNAs (piRNAs).
(Dana et al., 2017)Although these classes differ in their biogenesis and specific protein partners, they share the common feature of guiding effector complexes to complementary RNA targets to regulate gene expression or maintain genome stability.
Mechanism of RNAi Mediated by siRNAs 
In the classic RNAi pathway, long dsRNA or precursor molecules are first processed into siRNAs. This occurs through the action of Dicer, an RNase III–family endonuclease that cleaves long dsRNA into short duplexes of approximately 21–23 nucleotides. These siRNA duplexes typically contain 2-nucleotide 3′ overhangs on each end, a structural hallmark of Dicer processing.
The resulting siRNA duplex is then loaded into the RNA-induced silencing complex (RISC), a multiprotein effector complex. During RISC loading, the two strands of the siRNA are separated: The strand with the less stable 5′ end is preferentially selected as the guide strand; The opposite strand (passenger strand) is usually degraded. (Dana et al., 2017)
Once assembled, the guide-strand–containing RISC scans cellular mRNAs for complementary sequences. Base pairing between the guide siRNA and its target mRNA directs RISC to the target. A key catalytic component of RISC is Argonaute 2 (Ago2), which cleaves the target mRNA within the region paired to the siRNA. (Dana et al., 2017) This cleavage event leads to degradation of the mRNA and, consequently, silencing of gene expression.
Challenges of siRNA Delivery and Delivery Systems
Unmodified siRNA have two main disadvantages, including low stability and poor pharmacokinetic behavior; the possible off-target effects. (Hu et al., 2020) While siRNAs can potently silence genes once inside the cytoplasm, their delivery into cells and tissues is a major barrier: siRNAs are negatively charged and hydrophilic, so they do not readily cross the hydrophobic lipid bilayer of cell membranes. They are rapidly degraded by nucleases (RNases) in biological fluids. Even when taken up by endocytosis, siRNAs can become trapped in endosomes and degraded before reaching the cytoplasm.
To address these challenges, various siRNA delivery systems have been developed. These are broadly divided into two main categories:
·       Non-viral delivery systems, including:
o   Polymers
o   Lipids
o   Peptides
·       Viral delivery systems
These carriers act as “vehicles” that protect siRNA, enhance its uptake, and help it reach the cytoplasm where the RNAi machinery resides.
Version 2 - Target audience: interdisciplinary researchers and bio students
RNAi and Small Noncoding RNAs
RNA interference (RNAi) is a conserved biological mechanism in which double-stranded RNA (dsRNA) triggers the sequence-specific silencing of target genes. In simple terms, RNAi allows cells to use short RNA molecules as “guides” to find matching messenger RNAs (mRNAs) and reduce their expression. When the guide RNA finds its complementary mRNA, it can lead to mRNA cleavage or block its translation into protein. Because almost any gene with a known sequence can, in principle, be targeted, RNAi has become a powerful tool for both basic research and therapeutic development.
The RNA molecules involved in these pathways are small—typically 20–30 nucleotides long—and they do not encode proteins. Instead, they regulate other RNAs or maintain genome stability. These small noncoding RNAs are usually divided into three major classes: short interfering RNAs (siRNAs), microRNAs (miRNAs), and Piwi-interacting RNAs (piRNAs). (Dana et al., 2017) siRNAs and miRNAs mainly regulate gene expression at the mRNA level, while piRNAs are more closely associated with silencing transposable elements and protecting the germline genome. (Dana et al., 2017) Although they are generated in different ways and work with different protein partners, all three classes share a common logic: they guide protein complexes to RNA targets through base pairing, using sequence complementarity as a kind of molecular “address label.”
For readers from computer science or other fields, you can think of small RNAs as short “query strings” that are matched against a large database of mRNA sequences. When a good match is found, the system flags that mRNA for silencing. This makes RNAi conceptually similar to a programmable search-and-destroy system for RNA molecules inside the cell.
Mechanism of RNAi Mediated by siRNAs
In the classical siRNA-mediated RNAi pathway, the process begins with long double-stranded RNA or a suitable precursor molecule. An enzyme called Dicer, which belongs to the RNase III family, recognizes this dsRNA and cuts it into short RNA duplexes about 21–23 nucleotides long. These siRNA duplexes typically have a characteristic structure: each strand ends with a 2-nucleotide overhang at the 3′ end, which reflects the way Dicer cleaves the RNA.
The siRNA duplex is then loaded into a protein assembly known as the RNA-induced silencing complex (RISC). Inside RISC, the two strands of the duplex are separated. Usually, the strand whose 5′ end is less thermodynamically stable is chosen as the “guide” strand, while the other “passenger” strand is degraded (Dana et al., 2017). This selection step is important because only one strand should remain to direct the complex to its target.
Once the guide strand is in place, the RISC complex scans cellular mRNAs for sequences that are complementary to the guide. When sufficient base pairing occurs between the guide siRNA and a target mRNA, RISC binds tightly to that mRNA. A key catalytic protein within RISC is Argonaute 2, which acts as an endonuclease. Ago2 cleaves the target mRNA at a specific site within the paired region. After cleavage, the mRNA is degraded, and the corresponding protein is produced at much lower levels. From an engineering perspective, this entire pathway behaves like a programmable silencing module: by changing the siRNA sequence, you can redirect RISC to different mRNAs.
Challenges of siRNA Delivery and Delivery Systems
Although siRNAs are powerful once they reach the cytoplasm and engage the RNAi machinery, using them in experiments or therapies is not straightforward. Unmodified siRNAs have two major drawbacks: they are unstable in biological environments and often show poor pharmacokinetic behavior (Hu et al., 2020). Chemically, siRNAs are short, negatively charged, and hydrophilic. These properties make them highly susceptible to degradation by nucleases (RNases) in blood and tissue fluids and prevent them from freely crossing the hydrophobic lipid bilayer of cell membranes. Even when cells take up siRNAs by endocytosis, the molecules can become trapped inside endosomes and eventually degraded in lysosomes, instead of reaching the cytoplasm where RISC resides.
To overcome these barriers, a variety of siRNA delivery systems have been developed. These systems can be divided into non-viral and viral strategies. Non-viral delivery systems typically use synthetic materials such as polymers, lipids, or peptides. Positively charged (cationic) polymers can bind the negatively charged siRNA and condense it into nanoparticles that are easier for cells to internalize. Lipid-based systems—such as liposomes or lipid nanoparticles—can encapsulate siRNA, protect it from degradation, and promote fusion with cell membranes or endosomal escape. Peptide-based carriers, including cell-penetrating peptides, can help shuttle siRNA across the membrane or target it to particular cell types. Viral delivery systems, in contrast, use engineered viruses as vectors to express siRNA or shRNA inside cells, taking advantage of the virus’s natural ability to enter cells efficiently.
These delivery systems can be thought of as specialized “vehicles” that carry a fragile but highly specific “payload” siRNA to the right intracellular destination. Effective delivery is just as important as good sequence design: without an appropriate carrier, even a perfectly designed siRNA will fail to silence its target gene in a real biological system.
 
2. siRNA Experimental Workflow
siRNA design
Designing siRNA is not just picking any 21-nt stretch from an mRNA; it is a multi-factor optimization problem. In practice, you start from a known gene or transcript accession number and use a dedicated design program such as MysiRNA-Designer. The software first looks across all transcript variants of the gene to identify conserved regions, so that a single siRNA can effectively target multiple isoforms. It then evaluates target accessibility, preferring regions of the mRNA that are likely to be structurally exposed and therefore easier for RISC to bind.  Within these suitable regions, the program generates all possible siRNA candidates and scores each of them using several prediction models, including the MysiRNA score, Biopredsi, DISR, hermocomposition21, and i-Score. (Mysara, Garibaldi, & ElHefnawi, 2011) These models consider features such as nucleotide composition, thermodynamic properties, and known sequence patterns associated with high silencing efficacy. A multi-score filtration step then removes siRNAs that do not pass stringent thresholds derived from experimental data, so only candidates predicted to be highly active are retained. Finally, the remaining siRNAs are checked for off-target effects and SNPs, by examining both near-perfect and partial matches to other mRNAs across the transcriptome. The end result is a short list of siRNA sequences that are both potent and specific, which can then be synthesized and used for experiments.
Cell Transfection with siRNA
Once siRNA has been designed, the next major step is to deliver it into eukaryotic cells by transfection. Transfection with cationic lipids or polymers is a widely used non-viral method, and its success depends critically on cell health, cell density, and proper formation of nucleic acid–reagent complexes. Typically, cells such as HEK-293, CHO, or HeLa are grown under optimal culture conditions until they reach an appropriate density—neither too sparse nor overly confluent—and their viability is confirmed to be high before transfection. Healthy, actively dividing cells generally take up nucleic acids more efficiently and give more reproducible results. (Gopalakrishnan & Wolff, 2008)
Immediately before transfection, the lipid or polymer reagent is mixed with DNA or siRNA in a serum-free medium to form complexes. This step allows the positively charged reagent to bind and package the negatively charged nucleic acid into particles that cells can internalize. After a short incubation to let these complexes form, they are added to the cell culture. For adherent cells in plates, the mixture is simply layered onto the cells; for suspension cells in spinner flasks, the complexes are added to the flask and maintained under gentle stirring to keep cells and complexes well mixed. The cells are then incubated under standard culture conditions for a defined period, often around 24 hours, to allow uptake and expression or knockdown to occur. (Gopalakrishnan & Wolff, 2008)
Transfection efficiency and cell health are evaluated after this incubation. This can be done using a reporter gene (for example, measuring luciferase activity or staining for β-galactosidase) and by checking viability with a dye such as Trypan Blue. Comparing transfected cells to untransfected controls helps distinguish true transfection-dependent effects from background signals. In the context of siRNA experiments, successful transfection is ultimately confirmed by measuring the reduction in target mRNA or protein levels, linking the design and delivery steps into a complete functional workflow.
Attached document:
1.    Protocol article: MysiRNA-Designer: A Workflow for Efficient siRNA Design
2.    Protocol article: siRNA and DNA transfer to cultured cells
References: 
Dana, H., Chalbatani, G. M., Mahmoodzadeh, H., Karimloo, R., Rezaiean, O., Moradzadeh, A., Mehmandoost, N., Moazzen, F., Mazraeh, A., & Marmari, V. (2017). Molecular mechanisms and biological functions of siRNA. International journal of biomedical science: IJBS, 13(2), 48. 
Gopalakrishnan, B., & Wolff, J. (2008). siRNA and DNA transfer to cultured cells. Macromolecular Drug Delivery: Methods and Protocols, 31-52. 
Hu, B., Zhong, L., Weng, Y., Peng, L., Huang, Y., Zhao, Y., & Liang, X.-J. (2020). Therapeutic siRNA: state of the art. Signal transduction and targeted therapy, 5(1), 101. 
Mysara, M., Garibaldi, J. M., & ElHefnawi, M. (2011). MysiRNA-designer: a workflow for efficient siRNA design. Plos one, 6(10), e25642. 

3. How this project helps with drug design and medical application？
AI-Guided Therapeutic siRNA Design Pipeline：
1.1：Machine learning models for efficacy prediction
Machine learning for siRNA efficiency prediction: A systematic review: https://www.sciencedirect.com/science/article/pii/S2772632024000102?ref=pdf_download&fr=RR-2&rr=99fd7c61ead53b42
1.1.1 How have ML approaches to efficacy prediction evolved since the advent of rational siRNA design?
1.1.1.1: Linear regression
1.1.1.2: Support vector machines
1.1.1.3: Artificial neural networks
1.1.1.4: Ensemble approaches
1.1.2. What features are important to include to automate siRNA efficacy prediction with AI? 
1.1.2.1: Base pattern
1.1.2.2: Nucleotide composition
1.1.2.3: Thermodynamic properties
1.1.2.4: Secondary structure characteristics
1.1.2.5: mRNA targets 
1.1.2.6: Experimental conditions
1.1.3. What challenges are most prominent in ML-aided siRNA efficacy prediction efforts?
1.1.3.1: Data quantity 
1.1.3.2: Heterogeneous experimental data
1.1.3.3: Interpretability
1.1.3.4:  Inconsistent feature selection
1.1.3.5: Off-target effects
https://www.biorxiv.org/content/10.1101/2024.02.02.578533v1.full
OligoFormer: an accurate and robust prediction method for siRNA design

Designing highly efficient siRNAs remains a challenge because of:
dataset biases (many data sets are small, heterogeneous)


limitations of existing prediction methods


off-target effects (where the siRNA affects unintended transcripts)

OligoFormer has three modules:
Thermodynamic calculation module: computes thermodynamic parameters of siRNA / target interaction.


RNA-FM module: uses a pretrained RNA foundation model (language model for RNA) to embed RNA sequence features.


Oligo encoder module: the core neural network module built on a transformer encoder architecture (plus BiLSTM etc) that processes siRNA + mRNA sequence inputs to learn features. 

Revolutionizing Drug Development: The Impact of AI on siRNA Design
https://synapse.patsnap.com/blog/revolutionizing-drug-development-the-impact-of-ai-on-sirna-design

BLOCK-iT™ RNAi Designer from Thermo Fisher, which supports both standard siRNAs and chemically modified ones (e.g., “Stealth RNAi” for better stability and lower immunogenicity).
Another tool is siDirect, which prioritizes specificity by avoiding SNP sites, non-ORF regions, and unfavorable RNA structures to reduce off-target effects.

1.2：Chemical modification advisor
Why chemical modification? 
https://pmc.ncbi.nlm.nih.gov/articles/PMC12205987/pdf/gkaf479.pdf
Systematic analysis of siRNA and mRNA features impacting fully chemically modified siRNA efficacy 
The chemical modification pattern of the siRNA (e.g., richer 2′-O-methyl content) significantly impacted efficacy. Some patterns yielded higher “hit rates” (defined as e.g., target expression ≤35%) than others.
Current algorithms on chemical modification
Cm‑siRPred: Predicting chemically modified siRNA efficiency based on multi-view learning strategy
https://pubmed.ncbi.nlm.nih.gov/38460652/
Cm-siRPred, Multi-view representation: They represent each cm-siRNA using several “views”:
The double-strand sequence information,


The chemical modification profile (i.e., which nucleotides are modified and how),


The physicochemical properties associated with the modifications.


The architecture includes:


A cross-attention model to correlate different representation vectors globally (i.e., linking sequence, modification, and physicochemical views).


A two-layer convolutional neural network (CNN) module to learn local correlation features (within each view) or local interactions between the features.


They trained and validated the model via cross-validation, an independent dataset, and case studies applied to approved siRNA drugs.


They also built a webserver so that other researchers can input cm-siRNAs and get predicted efficiency via the tool.

2. Disease-Specific siRNA Design Modules
KRAS Therapeutic Silencing of KRAS using Systemically Delivered siRNA in Lung Cancer
https://pmc.ncbi.nlm.nih.gov/articles/PMC4416486/pdf/nihms655104.pdf
They designed siRNA sequences specific to mutant KRAS (and/or wild-type KRAS) and ensured specificity for the oncogenic form. PMC


They used a systemic delivery platform: namely, lipid nanoparticles (or similar carriers) that can protect siRNA in circulation, target tumor tissue, and mediate uptake into tumor cells. PMC


Animal models: They used a lung cancer model (presumably mice) bearing KRAS-mutant lung tumors, and administered the KRAS-targeting siRNA systemically. They compared tumor progression, KRAS expression levels, downstream pathway impact, and survival outcomes between treated vs control groups. (Details from full text)


They assessed parameters including: KRAS mRNA/protein knockdown, downstream signaling (e.g., ERK/MAPK pathway), tumor size/volume, metastasis, and overall mouse survival.





Reporter-Based siRNA Validation System
Components:
Short synthetic DNA fragment containing RNAi target sequence
Targeting reporter expression vector (EGFP or firefly luciferase)
Triggering siRNA expression vector
Reference protein vector (GST or Renilla luciferase) for normalization
Readouts: Quantifiable fluorescence (EGFP) or bioluminescence (luciferase)
Advantages:
Rapid screening (24-48 hours post-transfection)
Cost-effective (requires only short DNA fragment)
Quantitative efficacy measurement
High-throughput compatible
Cell model: Baby hamster kidney (BHK) fibroblasts recommended for non-human screening
Validation methods:
Northern blot
qRT-PCR or real-time RT-PCR
Western blot
Immunostaining
Functional activity assay
