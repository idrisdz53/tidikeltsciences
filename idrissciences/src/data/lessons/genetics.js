export const geneticsLessons = [
  {
    id: 'les-gen-01',
    subjectSlug: 'genetics',
    chapterId: 'chap-01',
    chapterLabel: 'Chapter 01',
    order: 1,
    slug: 'independent-assortment',
    title: 'Independent Assortment',
    frenchTitle: 'Ségrégation Indépendante',
    readTime: '10 min',
    videoUrl: '', // Placeholder until real YouTube embed URL is added
    pdfUrl: '/samples/genetics/lesson-01-independent-assortment.pdf',
    summary:
      'Mendel’s Second Law states that alleles of two different genes located on different chromosomes assort independently during gamete formation.',
    sections: [
      {
        id: 'key-concepts',
        heading: '1. Core Principle (Mendel’s Second Law)',
        paragraphs: [
          'When tracking two traits governed by genes on separate chromosomes (dihybrid cross), the segregation of one allele pair does not influence the segregation of the other pair during Metaphase I of meiosis.',
          'A classic dihybrid cross between two double heterozygotes (AaBb × AaBb) produces four gamete types in equal proportions (1/4 AB, 1/4 Ab, 1/4 aB, 1/4 ab).',
        ],
      },
      {
        id: 'ratios',
        heading: '2. Expected Phenotypic Ratios',
        paragraphs: [
          'Under complete dominance for both genes, an F1 × F1 cross yields the characteristic 9:3:3:1 phenotypic ratio in F2.',
          'A test cross (AaBb × aabb) is used to verify independence directly and yields a 1:1:1:1 phenotypic ratio across all four classes.',
        ],
      },
    ],
    callout: {
      type: 'exam-tip',
      title: 'USTHB Exam Tip',
      content:
        'Always check the test cross (AaBb × aabb) first. If the four phenotypic classes appear in roughly equal 25% proportions (1:1:1:1), the genes assort independently.',
    },
    diagram: {
      figureNumber: 'Figure 1.1',
      title: 'Dihybrid Test Cross (AaBb × aabb)',
      caption:
        'Placeholder diagram: Equal 1:1:1:1 gamete distribution when loci reside on non-homologous chromosomes.',
    },
    quiz: [
      {
        id: 'q-ia-1',
        question:
          'What phenotypic ratio is expected from a dihybrid test cross (AaBb × aabb) if the two genes assort independently?',
        options: ['9:3:3:1', '3:1', '1:1:1:1', '1:2:1'],
        correctIndex: 2,
        explanation:
          'A double heterozygote produces four equally frequent gametes (AB, Ab, aB, ab), which combine with the tester (ab) to give a 1:1:1:1 ratio.',
      },
    ],
  },
  {
    id: 'les-gen-02',
    subjectSlug: 'genetics',
    chapterId: 'chap-01',
    chapterLabel: 'Chapter 01',
    order: 2,
    slug: 'linked-genes',
    title: 'Linked Genes',
    frenchTitle: 'Gènes Liés & Carte Factorielle',
    readTime: '12 min',
    videoUrl: '',
    pdfUrl: '/samples/genetics/lesson-02-linked-genes.pdf',
    summary:
      'Genes located close together on the same chromosome tend to be inherited together unless separated by crossing-over during Prophase I.',
    sections: [
      {
        id: 'linkage',
        heading: '1. Complete vs. Partial Linkage',
        paragraphs: [
          'When two loci sit on the same chromosome, they violate Mendel’s Second Law. In a test cross, parental phenotypes appear at much higher frequencies than recombinant phenotypes.',
          'Crossing-over between non-sister chromatids during Prophase I generates recombinant gametes. The farther apart two genes are, the higher the probability of recombination.',
        ],
      },
      {
        id: 'mapping',
        heading: '2. Genetic Distance (centiMorgan)',
        paragraphs: [
          'Genetic distance is calculated as the Recombination Frequency (RF): RF (%) = (Number of Recombinants / Total Offspring) × 100.',
          '1% recombination equals 1 centiMorgan (cM) or 1 map unit. Note that recombination frequency between two loci never exceeds 50%.',
        ],
      },
    ],
    callout: {
      type: 'definition',
      title: 'Key Formula — Recombination Frequency',
      content: 'd (cM) = (Recombinants / Total Progeny) × 100. If d < 50 cM, the genes are linked.',
    },
    diagram: {
      figureNumber: 'Figure 2.1',
      title: 'Crossing-Over Between Homologous Chromosomes',
      caption:
        'Placeholder diagram: Chiasma formation during Prophase I producing two parental and two recombinant chromatids.',
    },
    quiz: [
      {
        id: 'q-lg-1',
        question:
          'In a test cross of 1,000 offspring, 140 show recombinant phenotypes. What is the genetic distance between the two genes?',
        options: ['7 cM', '14 cM', '28 cM', '86 cM'],
        correctIndex: 1,
        explanation:
          'RF = (140 / 1000) × 100 = 14%, which corresponds to a genetic map distance of 14 centiMorgans (cM).',
      },
    ],
  },
  {
    id: 'les-gen-03',
    subjectSlug: 'genetics',
    chapterId: 'chap-01',
    chapterLabel: 'Chapter 01',
    order: 3,
    slug: 'sex-linked-inheritance',
    title: 'Sex-Linked Inheritance',
    frenchTitle: 'Hérédité Liée au Sexe',
    readTime: '10 min',
    videoUrl: '',
    pdfUrl: '/samples/genetics/lesson-03-sex-linked-inheritance.pdf',
    summary:
      'Genes carried on sex chromosomes (X or Y) produce distinct inheritance patterns between males and females, often revealed by reciprocal crosses.',
    sections: [
      {
        id: 'x-linked',
        heading: '1. X-Linked Traits & Hemizygosity',
        paragraphs: [
          'In XY systems (humans, Drosophila), females (XX) carry two alleles for X-linked genes, while males (XY) are hemizygous and carry only one allele.',
          'Because males have no second X chromosome to mask a recessive allele, X-linked recessive traits appear much more frequently in males than in females.',
        ],
      },
      {
        id: 'reciprocal',
        heading: '2. Identifying Sex Linkage via Reciprocal Crosses',
        paragraphs: [
          'If swapping the maternal and paternal phenotypes in a cross produces different F1 or F2 ratios, the gene is likely sex-linked rather than autosomal.',
        ],
      },
    ],
    callout: {
      type: 'exam-tip',
      title: 'Classic Clue in Pedigrees & Crosses',
      content:
        'An affected father never passes an X-linked trait to his sons (he passes the Y chromosome), but he passes the X allele to 100% of his daughters.',
    },
    diagram: {
      figureNumber: 'Figure 3.1',
      title: 'Reciprocal Cross in Drosophila (White-Eye Locus)',
      caption:
        'Placeholder diagram: Comparing white-eyed male × red-eyed female vs. red-eyed male × white-eyed female.',
    },
    quiz: [
      {
        id: 'q-sl-1',
        question:
          'Why do X-linked recessive disorders appear more often in males (XY) than in females (XX)?',
        options: [
          'The Y chromosome activates recessive alleles',
          'Males are hemizygous and need only one copy of the recessive allele',
          'Females cannot inherit an X chromosome from their father',
          'X-linked genes mutate faster in males',
        ],
        correctIndex: 1,
        explanation:
          'Males carry only a single X chromosome, so a single recessive allele on that X is always expressed phenotypically.',
      },
    ],
  },
  {
    id: 'les-gen-04',
    subjectSlug: 'genetics',
    chapterId: 'chap-02',
    chapterLabel: 'Chapter 02',
    order: 4,
    slug: 'haploid-genetics',
    title: 'Haploid Genetics',
    frenchTitle: 'Génétique des Haploïdes (Tétrades)',
    readTime: '14 min',
    videoUrl: '',
    pdfUrl: '/samples/genetics/lesson-04-haploid-genetics.pdf',
    summary:
      'Haploid organisms like Neurospora and yeast allow direct observation of all four meiotic products (tetrads), making centromere mapping possible.',
    sections: [
      {
        id: 'tetrad-types',
        heading: '1. Unordered Tetrad Analysis (PD, NPD, T)',
        paragraphs: [
          'Because haploid organisms express every allele directly without dominance masking, tetrad analysis classifies asci into Parental Ditype (PD), Non-Parental Ditype (NPD), and Tetratype (T).',
          'If PD ≈ NPD, the two genes are unlinked. If PD is significantly greater than NPD, the genes are linked on the same chromosome.',
        ],
      },
      {
        id: 'ordered-tetrads',
        heading: '2. Ordered Tetrads & Gene-to-Centromere Distance',
        paragraphs: [
          'In organisms like Neurospora crassa, spores stay in the exact linear order of meiotic division. First-division segregation (4:4) means no crossing-over occurred between the gene and its centromere.',
          'Second-division segregation (2:2:2:2 or 2:4:2) indicates crossing-over occurred. Distance to centromere = (1/2) × (% Second-Division Segregation asci).',
        ],
      },
    ],
    callout: {
      type: 'definition',
      title: 'Gene-to-Centromere Formula',
      content:
        'd (gene–centromere) = (Post-reduction asci / Total asci) × (1 / 2) × 100. Never forget the factor of 1/2 because only 2 of the 4 chromatids recombine.',
    },
    diagram: {
      figureNumber: 'Figure 4.1',
      title: 'Pre-Reduction (4:4) vs. Post-Reduction (2:2:2:2) Asci',
      caption:
        'Placeholder diagram: Spore arrangement in Neurospora crassa ordered asci with and without crossing-over.',
    },
    quiz: [
      {
        id: 'q-hg-1',
        question:
          'In an unordered tetrad analysis, what relationship between Parental Ditype (PD) and Non-Parental Ditype (NPD) indicates two genes are linked?',
        options: ['PD ≈ NPD', 'PD >> NPD', 'NPD >> PD', 'T = 0'],
        correctIndex: 1,
        explanation:
          'When two genes are linked, generating an NPD requires a rare four-strand double crossover, making PD vastly outnumber NPD.',
      },
    ],
  },
  {
    id: 'les-gen-05',
    subjectSlug: 'genetics',
    chapterId: 'chap-02',
    chapterLabel: 'Chapter 02',
    order: 5,
    slug: 'genetic-mutations',
    title: 'Genetic Mutations',
    frenchTitle: 'Mutations Génétiques',
    readTime: '11 min',
    videoUrl: '',
    pdfUrl: '/samples/genetics/lesson-05-genetic-mutations.pdf',
    summary:
      'Heritable changes in DNA sequence range from single-nucleotide point mutations to large chromosomal rearrangements.',
    sections: [
      {
        id: 'point-mutations',
        heading: '1. Point Mutations (Substitutions)',
        paragraphs: [
          'A base substitution replaces one nucleotide with another. Depending on the genetic code, it can be silent (same amino acid), missense (different amino acid), or nonsense (premature stop codon).',
          'Transitions swap purine-for-purine (A ↔ G) or pyrimidine-for-pyrimidine (C ↔ T), while transversions swap a purine with a pyrimidine.',
        ],
      },
      {
        id: 'frameshift',
        heading: '2. Insertions, Deletions & Frameshifts',
        paragraphs: [
          'Inserting or deleting a number of nucleotides not divisible by three shifts the entire mRNA reading frame downstream, usually producing a non-functional protein and an early stop codon.',
        ],
      },
    ],
    callout: {
      type: 'exam-tip',
      title: 'Distinguishing Silent vs. Nonsense Quickly',
      content:
        'Check the genetic code table: a silent mutation usually hits the 3rd (wobble) base of a codon, whereas a nonsense mutation creates UAA, UAG, or UGA.',
    },
    diagram: {
      figureNumber: 'Figure 5.1',
      title: 'Point Mutations vs. Frameshift Mutation Impact',
      caption:
        'Placeholder diagram: Comparison of silent, missense, nonsense, and single-base deletion effects on a polypeptide chain.',
    },
    quiz: [
      {
        id: 'q-gm-1',
        question:
          'Which type of point mutation converts an amino-acid-coding codon into a premature stop codon (UAA, UAG, or UGA)?',
        options: [
          'Silent mutation',
          'Missense mutation',
          'Nonsense mutation',
          'In-frame deletion',
        ],
        correctIndex: 2,
        explanation:
          'A nonsense mutation introduces an early stop codon, terminating translation prematurely and truncating the protein.',
      },
    ],
  },
];
