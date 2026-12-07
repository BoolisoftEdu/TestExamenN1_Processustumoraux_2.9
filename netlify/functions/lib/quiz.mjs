const assets={};
const QUESTIONS=[
  {
    "id": 1,
    "type": "QCS",
    "text": "Parmi les propositions suivantes concernant l'Anatomie et Cytologie Pathologiques (ACP), laquelle est vraie ?",
    "options": [
      {
        "key": "A",
        "text": "Elle étudie uniquement les maladies infectieuses."
      },
      {
        "key": "B",
        "text": "Elle étudie les altérations morphologiques des cellules et des tissus."
      },
      {
        "key": "C",
        "text": "Elle permet uniquement de réaliser des prises de sang."
      },
      {
        "key": "D",
        "text": "Elle remplace l'imagerie médicale."
      }
    ],
    "correct": [
      "B"
    ],
    "feedback": "Selon le corrigé fourni : B. Elle étudie les altérations morphologiques des cellules et des tissus."
  },
  {
    "id": 2,
    "type": "QCS",
    "text": "Parmi les propositions suivantes, quelle tumeur maligne se développe à partir des mélanocytes ?",
    "options": [
      {
        "key": "A",
        "text": "Naevus naevo-cellulaire"
      },
      {
        "key": "B",
        "text": "Chondrosarcome"
      },
      {
        "key": "C",
        "text": "Mélanome"
      },
      {
        "key": "D",
        "text": "Papillome"
      }
    ],
    "correct": [
      "C"
    ],
    "feedback": "Selon le corrigé fourni : C. Mélanome"
  },
  {
    "id": 3,
    "type": "QCS",
    "text": "Parmi les propositions suivantes, quelle tumeur maligne est issue d'un épithélium glandulaire ?",
    "options": [
      {
        "key": "A",
        "text": "Fibrosarcome"
      },
      {
        "key": "B",
        "text": "Adénocarcinome"
      },
      {
        "key": "C",
        "text": "Liposarcome"
      },
      {
        "key": "D",
        "text": "Mélanome"
      }
    ],
    "correct": [
      "B"
    ],
    "feedback": "Selon le corrigé fourni : B. Adénocarcinome"
  },
  {
    "id": 4,
    "type": "QCS",
    "text": "Les cancers n’ont pas la même fréquence selon le sexe et la localisation de la tumeur. Indiquer la ou les réponses justes :",
    "options": [
      {
        "key": "A",
        "text": "Le cancer le plus fréquent chez l’homme est le cancer du poumon"
      },
      {
        "key": "B",
        "text": "Le cancer le plus fréquent chez l’homme est le cancer colo-rectal"
      },
      {
        "key": "C",
        "text": "Le cancer le plus fréquent chez la femme est le cancer du sein"
      },
      {
        "key": "D",
        "text": "Le cancer le plus fréquent chez la femme est le cancer du poumon"
      }
    ],
    "correct": [
      "C"
    ],
    "feedback": "Selon le corrigé fourni : C. Le cancer le plus fréquent chez la femme est le cancer du sein"
  },
  {
    "id": 5,
    "type": "QCS",
    "text": "La prévalence correspond à :",
    "options": [
      {
        "key": "A",
        "text": "Le nombre de nouveaux cas sur une année"
      },
      {
        "key": "B",
        "text": "Le nombre total de personnes atteintes d'une maladie à un moment donné"
      },
      {
        "key": "C",
        "text": "Le nombre de décès liés à une maladie"
      },
      {
        "key": "D",
        "text": "La probabilité de guérison"
      }
    ],
    "correct": [
      "B"
    ],
    "feedback": "Selon le corrigé fourni : B. Le nombre total de personnes atteintes d'une maladie à un moment donné"
  },
  {
    "id": 6,
    "type": "QCS",
    "text": "Parmi les propositions suivantes concernant l'Anatomie et Cytologie Pathologiques (ACP), laquelle est vraie ?",
    "options": [
      {
        "key": "A",
        "text": "Elle étudie uniquement les maladies infectieuses."
      },
      {
        "key": "B",
        "text": "Elle étudie les altérations morphologiques des cellules et des tissus."
      },
      {
        "key": "C",
        "text": "Elle permet uniquement de réaliser des prises de sang."
      },
      {
        "key": "D",
        "text": "Elle remplace l'imagerie médicale."
      }
    ],
    "correct": [
      "B"
    ],
    "feedback": "Selon le corrigé fourni : B. Elle étudie les altérations morphologiques des cellules et des tissus."
  },
  {
    "id": 7,
    "type": "QCS",
    "text": "Parmi les propositions suivantes, quelle tumeur maligne se développe à partir des mélanocytes ?",
    "options": [
      {
        "key": "A",
        "text": "Naevus naevo-cellulaire"
      },
      {
        "key": "B",
        "text": "Chondrosarcome"
      },
      {
        "key": "C",
        "text": "Mélanome"
      },
      {
        "key": "D",
        "text": "Papillome"
      }
    ],
    "correct": [
      "C"
    ],
    "feedback": "Selon le corrigé fourni : C. Mélanome"
  },
  {
    "id": 8,
    "type": "QCS",
    "text": "Parmi les propositions suivantes, quelle tumeur maligne est issue d'un épithélium glandulaire ?",
    "options": [
      {
        "key": "A",
        "text": "Fibrosarcome"
      },
      {
        "key": "B",
        "text": "Adénocarcinome"
      },
      {
        "key": "C",
        "text": "Liposarcome"
      },
      {
        "key": "D",
        "text": "Mélanome"
      }
    ],
    "correct": [
      "B"
    ],
    "feedback": "Selon le corrigé fourni : B. Adénocarcinome"
  },
  {
    "id": 9,
    "type": "QCS",
    "text": "Parmi les propositions suivantes, laquelle est vraie ? Avant de faire une chimiothérapie chez une patiente de 65 ans qui présente un cancer du sein gauche localisé, récepteurs hormonaux positifs, Her2 négatif, Ki 67 à 15 %, grade 2 ; l'IDE qui l’accueille et vérifie son dossier avant la chimiothérapie doit obligatoirement s’assurer de :",
    "options": [
      {
        "key": "A",
        "text": "Que la patiente a une chambre implantable ou un cathéter veineux à insertion centrale avec un reflux présent."
      },
      {
        "key": "B",
        "text": "Que la patiente a une date de RDV avec son oncologue"
      },
      {
        "key": "C",
        "text": "Que la patiente a une consultation d'anesthésie"
      },
      {
        "key": "D",
        "text": "Que la patiente est à jeun"
      },
      {
        "key": "E",
        "text": "Que la patiente est en possession de ses ordonnances de support"
      }
    ],
    "correct": [
      "A"
    ],
    "feedback": "Selon le corrigé fourni : A. Que la patiente a une chambre implantable ou un cathéter veineux à insertion centrale avec un reflux présent."
  },
  {
    "id": 10,
    "type": "QCS",
    "text": "Parmi les propositions suivantes concernant la leucémie lymphoïde chronique, laquelle est fausse ?",
    "options": [
      {
        "key": "A",
        "text": "Il s’agit d’un syndrome lymphoprolifératif constitué de lymphocytes immatures."
      },
      {
        "key": "B",
        "text": "Elle ne se transforme jamais en leucémie aiguë."
      },
      {
        "key": "C",
        "text": "Elle peut être à l’origine d’une anémie."
      },
      {
        "key": "D",
        "text": "Elle peut être à l’origine d’une thrombopénie."
      }
    ],
    "correct": [
      "B"
    ],
    "feedback": "Selon le corrigé fourni : B. Elle ne se transforme jamais en leucémie aiguë."
  },
  {
    "id": 11,
    "type": "QCS",
    "text": "Concernant les examens utilisés pour diagnostiquer une leucémie lymphoïde chronique (LLC), quelle méthode est habituellement retenue pour confirmer le diagnostic ?",
    "options": [
      {
        "key": "A",
        "text": "L’étude de la moelle osseuse par myélogramme."
      },
      {
        "key": "B",
        "text": "L’analyse des marqueurs des lymphocytes circulants par immunophénotypage sanguin."
      },
      {
        "key": "C",
        "text": "Le prélèvement et l’analyse d’un ganglion lymphatique."
      },
      {
        "key": "D",
        "text": "La réalisation d’une biopsie ostéomédullaire."
      }
    ],
    "correct": [
      "B"
    ],
    "feedback": "Selon le corrigé fourni : B. L’analyse des marqueurs des lymphocytes circulants par immunophénotypage sanguin."
  },
  {
    "id": 12,
    "type": "QCS",
    "text": "Parmi les signes cliniques suivants, lequel peut conduire à la découverte d’une leucémie myéloïde chronique (LMC) ?",
    "options": [
      {
        "key": "A",
        "text": "Une adénopathie cervicale isolée."
      },
      {
        "key": "B",
        "text": "Une splénomégalie."
      },
      {
        "key": "C",
        "text": "Une éruption cutanée diffuse."
      },
      {
        "key": "D",
        "text": "Une douleur thoracique."
      }
    ],
    "correct": [
      "B"
    ],
    "feedback": "Selon le corrigé fourni : B. Une splénomégalie."
  },
  {
    "id": 13,
    "type": "QCS",
    "text": "Concernant l'aplasie fébrile, laquelle des propositions suivantes est correcte ?",
    "options": [
      {
        "key": "A",
        "text": "L'antibiothérapie peut être débutée après réception des résultats des prélèvements microbiologiques."
      },
      {
        "key": "B",
        "text": "L'aplasie fébrile est une urgence médicale en raison du risque de choc septique."
      },
      {
        "key": "C",
        "text": "L'isolement protecteur est contre-indiqué."
      },
      {
        "key": "D",
        "text": "La surveillance des constantes n'est pas nécessaire."
      }
    ],
    "correct": [
      "B"
    ],
    "feedback": "Selon le corrigé fourni : B. L'aplasie fébrile est une urgence médicale en raison du risque de choc septique."
  },
  {
    "id": 14,
    "type": "QCS",
    "text": "Parmi les propositions suivantes concernant la leucémie myéloïde aiguë (LAM), laquelle est vraie ?",
    "options": [
      {
        "key": "A",
        "text": "La LAM est plus fréquente chez l'enfant que chez l'adulte."
      },
      {
        "key": "B",
        "text": "La LAM représente environ 80 % des leucémies aiguës chez l'adulte."
      },
      {
        "key": "C",
        "text": "La LAM est une maladie fréquente touchant plus de 100 cas pour 100 000 habitants par an."
      },
      {
        "key": "D",
        "text": "La cause des LAM de novo est toujours connue."
      }
    ],
    "correct": [
      "B"
    ],
    "feedback": "Selon le corrigé fourni : B. La LAM représente environ 80 % des leucémies aiguës chez l'adulte."
  },
  {
    "id": 15,
    "type": "QCS",
    "text": "Parmi les signes cliniques suivants, lequel est fréquemment observé lors d'une leucémie myéloïde aiguë (LAM) ?",
    "options": [
      {
        "key": "A",
        "text": "Purpura cutanéo-muqueux et hématomes."
      },
      {
        "key": "B",
        "text": "Hypertension artérielle sévère isolée."
      },
      {
        "key": "C",
        "text": "Prurit chronique sans autre symptôme."
      },
      {
        "key": "D",
        "text": "Bradycardie sans fièvre."
      }
    ],
    "correct": [
      "A"
    ],
    "feedback": "Selon le corrigé fourni : A. Purpura cutanéo-muqueux et hématomes."
  },
  {
    "id": 16,
    "type": "QCS",
    "text": "Parmi les propositions suivantes concernant le diagnostic de la leucémie myéloïde aiguë (LAM), laquelle est juste ?",
    "options": [
      {
        "key": "A",
        "text": "Le diagnostic est confirmé par la présence d'une splénomégalie."
      },
      {
        "key": "B",
        "text": "Le diagnostic est confirmé par un myélogramme montrant plus de 20 % de myéloblastes."
      },
      {
        "key": "C",
        "text": "Le diagnostic est confirmé par une thrombopénie isolée."
      },
      {
        "key": "D",
        "text": "Le diagnostic est confirmé par une hyperleucocytose."
      }
    ],
    "correct": [
      "B"
    ],
    "feedback": "Selon le corrigé fourni : B. Le diagnostic est confirmé par un myélogramme montrant plus de 20 % de myéloblastes."
  },
  {
    "id": 17,
    "type": "QCS",
    "text": "Parmi les propositions suivantes concernant les traitements du cancer du sein, laquelle est vraie ?",
    "options": [
      {
        "key": "A",
        "text": "Un cancer triple négatif est traité par hormonothérapie seule."
      },
      {
        "key": "B",
        "text": "Le trastuzumab est un traitement ciblant HER2."
      },
      {
        "key": "C",
        "text": "Le ganglion sentinelle est réalisé uniquement en cas de métastases."
      },
      {
        "key": "D",
        "text": "Le létrozole est un médicament de chimiothérapie."
      }
    ],
    "correct": [
      "B"
    ],
    "feedback": "Selon le corrigé fourni : B. Le trastuzumab est un traitement ciblant HER2."
  },
  {
    "id": 21,
    "type": "QCM",
    "text": "Parmi les propositions suivantes concernant le dépistage du cancer, lesquelles sont vraies ?",
    "options": [
      {
        "key": "A",
        "text": "Le dépistage recherche une maladie chez une personne sans symptôme."
      },
      {
        "key": "B",
        "text": "Le frottis cervico-utérin est un examen de dépistage."
      },
      {
        "key": "C",
        "text": "Le dépistage est réalisé uniquement chez les patients présentant des symptômes."
      },
      {
        "key": "D",
        "text": "La cytologie par brossage est un examen peu invasif."
      }
    ],
    "correct": [
      "A",
      "B",
      "D"
    ],
    "feedback": "Selon le corrigé fourni : A. Le dépistage recherche une maladie chez une personne sans symptôme. / B. Le frottis cervico-utérin est un examen de dépistage. / D. La cytologie par brossage est un examen peu invasif."
  },
  {
    "id": 22,
    "type": "QCM",
    "text": "Parmi les examens suivants, lesquels peuvent être utilisés en ACP ?",
    "options": [
      {
        "key": "A",
        "text": "La macroscopie"
      },
      {
        "key": "B",
        "text": "La microscopie"
      },
      {
        "key": "C",
        "text": "L'immunohistochimie"
      },
      {
        "key": "D",
        "text": "L'électrocardiogramme"
      }
    ],
    "correct": [
      "A",
      "B",
      "C"
    ],
    "feedback": "Selon le corrigé fourni : A. La macroscopie / B. La microscopie / C. L'immunohistochimie"
  },
  {
    "id": 23,
    "type": "QCM",
    "text": "Concernant la RCP en cancérologie, quelles propositions sont vraies ?",
    "options": [
      {
        "key": "A",
        "text": "Elle réunit différents professionnels de santé."
      },
      {
        "key": "B",
        "text": "Elle permet de discuter de la prise en charge du patient."
      },
      {
        "key": "C",
        "text": "Elle remplace l'analyse anatomopathologique."
      },
      {
        "key": "D",
        "text": "Elle peut conduire à une décision de chirurgie."
      }
    ],
    "correct": [
      "A",
      "B",
      "D"
    ],
    "feedback": "Selon le corrigé fourni : A. Elle réunit différents professionnels de santé. / B. Elle permet de discuter de la prise en charge du patient. / D. Elle peut conduire à une décision de chirurgie."
  },
  {
    "id": 24,
    "type": "QCM",
    "text": "Concernant le diagnostic d'un cancer, quelles propositions sont vraies ?",
    "options": [
      {
        "key": "A",
        "text": "La preuve anatomopathologique est indispensable."
      },
      {
        "key": "B",
        "text": "Une biopsie correspond à un prélèvement de tissu chez le patient."
      },
      {
        "key": "C",
        "text": "Plus de 95 % des cancers sont classés selon des critères ACP."
      },
      {
        "key": "D",
        "text": "Une prise de sang suffit toujours pour confirmer un cancer."
      }
    ],
    "correct": [
      "A",
      "B",
      "C"
    ],
    "feedback": "Selon le corrigé fourni : A. La preuve anatomopathologique est indispensable. / B. Une biopsie correspond à un prélèvement de tissu chez le patient. / C. Plus de 95 % des cancers sont classés selon des critères ACP."
  },
  {
    "id": 25,
    "type": "QCM",
    "text": "Concernant le rôle de l'ACP dans le choix du traitement, quelles propositions sont vraies ?",
    "options": [
      {
        "key": "A",
        "text": "L'ACP permet de déterminer le type précis du cancer."
      },
      {
        "key": "B",
        "text": "L'ACP participe à la classification TNM."
      },
      {
        "key": "C",
        "text": "L'examen extemporané est réalisé pendant une intervention chirurgicale."
      },
      {
        "key": "D",
        "text": "L'ACP n'a aucun rôle dans le choix des traitements."
      }
    ],
    "correct": [
      "A",
      "B",
      "C"
    ],
    "feedback": "Selon le corrigé fourni : A. L'ACP permet de déterminer le type précis du cancer. / B. L'ACP participe à la classification TNM. / C. L'examen extemporané est réalisé pendant une intervention chirurgicale."
  },
  {
    "id": 26,
    "type": "QCM",
    "text": "Parmi les propositions suivantes concernant les états précancéreux, lesquelles sont vraies ?",
    "options": [
      {
        "key": "A",
        "text": "Ils augmentent le risque de développer un cancer."
      },
      {
        "key": "B",
        "text": "Ce sont toujours des cancers déjà constitués."
      },
      {
        "key": "C",
        "text": "Une inflammation chronique peut être un état précancéreux."
      },
      {
        "key": "D",
        "text": "Certaines infections virales peuvent favoriser l'apparition d'un cancer."
      }
    ],
    "correct": [
      "A",
      "C",
      "D"
    ],
    "feedback": "Selon le corrigé fourni : A. Ils augmentent le risque de développer un cancer. / C. Une inflammation chronique peut être un état précancéreux. / D. Certaines infections virales peuvent favoriser l'apparition d'un cancer."
  },
  {
    "id": 27,
    "type": "QCM",
    "text": "Parmi les propositions suivantes, lesquelles correspondent à des situations précancéreuses ?",
    "options": [
      {
        "key": "A",
        "text": "Rectocolite hémorragique (RCH)"
      },
      {
        "key": "B",
        "text": "Infection à HPV"
      },
      {
        "key": "C",
        "text": "Dysplasie du col de l'utérus"
      },
      {
        "key": "D",
        "text": "Fracture du fémur"
      }
    ],
    "correct": [
      "A",
      "B",
      "C"
    ],
    "feedback": "Selon le corrigé fourni : A. Rectocolite hémorragique (RCH) / B. Infection à HPV / C. Dysplasie du col de l'utérus"
  },
  {
    "id": 28,
    "type": "QCM",
    "text": "Concernant l'Institut National du Cancer (INCa), quelles propositions sont vraies ?",
    "options": [
      {
        "key": "A",
        "text": "C'est une agence d'expertise sanitaire et scientifique en cancérologie"
      },
      {
        "key": "B",
        "text": "Il coordonne les actions de lutte contre le cancer"
      },
      {
        "key": "C",
        "text": "Il a été créé en 2004"
      },
      {
        "key": "D",
        "text": "Il dépend uniquement du ministère de la Santé"
      }
    ],
    "correct": [
      "A",
      "B",
      "C"
    ],
    "feedback": "Selon le corrigé fourni : A. C'est une agence d'expertise sanitaire et scientifique en cancérologie / B. Il coordonne les actions de lutte contre le cancer / C. Il a été créé en 2004"
  },
  {
    "id": 29,
    "type": "QCM",
    "text": "Concernant l'incidence, quelles propositions sont vraies ?",
    "options": [
      {
        "key": "A",
        "text": "Elle correspond au nombre de nouveaux cas d'une maladie sur une période donnée"
      },
      {
        "key": "B",
        "text": "Elle est généralement calculée sur une année"
      },
      {
        "key": "C",
        "text": "Elle s'exprime souvent pour 100 000 habitants"
      },
      {
        "key": "D",
        "text": "Elle correspond au nombre total de personnes vivant avec la maladie"
      }
    ],
    "correct": [
      "A",
      "B",
      "C"
    ],
    "feedback": "Selon le corrigé fourni : A. Elle correspond au nombre de nouveaux cas d'une maladie sur une période donnée / B. Elle est généralement calculée sur une année / C. Elle s'exprime souvent pour 100 000 habitants"
  },
  {
    "id": 30,
    "type": "QCM",
    "text": "Concernant la survie des cancers, quelles propositions sont vraies ?",
    "options": [
      {
        "key": "A",
        "text": "La survie se mesure à partir du diagnostic."
      },
      {
        "key": "B",
        "text": "Le cancer du pancréas présente une très faible survie à 5 ans."
      },
      {
        "key": "C",
        "text": "Le cancer de la prostate possède un excellent pronostic à 5 ans."
      },
      {
        "key": "D",
        "text": "Tous les cancers ont une survie comparable."
      }
    ],
    "correct": [
      "A",
      "B",
      "C"
    ],
    "feedback": "Selon le corrigé fourni : A. La survie se mesure à partir du diagnostic. / B. Le cancer du pancréas présente une très faible survie à 5 ans. / C. Le cancer de la prostate possède un excellent pronostic à 5 ans."
  },
  {
    "id": 31,
    "type": "QCM",
    "text": "Quelles propositions sont correctes :",
    "options": [
      {
        "key": "A",
        "text": "La rate et les ganglions lymphatiques sont des organes lymphoïdes secondaires."
      },
      {
        "key": "B",
        "text": "Certains tissus lymphoïdes diffus sont associés aux organes et font partie des organes lymphoïdes secondaires."
      },
      {
        "key": "C",
        "text": "Au cours des lymphomes, les organes lymphoïdes secondaires sont souvent le lieu du processus tumoral."
      },
      {
        "key": "D",
        "text": "Les leucémies aigues ne donnent jamais d’adénopathies."
      }
    ],
    "correct": [
      "A",
      "B",
      "C"
    ],
    "feedback": "Selon le corrigé fourni : A. La rate et les ganglions lymphatiques sont des organes lymphoïdes secondaires. / B. Certains tissus lymphoïdes diffus sont associés aux organes et font partie des organes lymphoïdes secondaires. / C. Au cours des lymphomes, les organes lymphoïdes secondaires sont souvent le lieu du processus tumoral."
  },
  {
    "id": 32,
    "type": "QCM",
    "text": "Quelles propositions sont correctes sur les masses médiastinales :",
    "options": [
      {
        "key": "A",
        "text": "Les lymphomes sont parfois responsables de masses médiastinales."
      },
      {
        "key": "B",
        "text": "Les masses médiastinales peuvent comprimer le cœur et les gros vaisseaux."
      },
      {
        "key": "C",
        "text": "Un patient avec une masse médiastinale doit être allongé en décubitus dorsal en attente du médecin."
      },
      {
        "key": "D",
        "text": "Les masses médiastinales sont souvent responsables d’un syndrome cave inferieur."
      }
    ],
    "correct": [
      "A",
      "B"
    ],
    "feedback": "Selon le corrigé fourni : A. Les lymphomes sont parfois responsables de masses médiastinales. / B. Les masses médiastinales peuvent comprimer le cœur et les gros vaisseaux."
  },
  {
    "id": 33,
    "type": "QCM",
    "text": "Parmi les propositions suivantes, lesquelles sont des organes lymphoïdes primaires ?",
    "options": [
      {
        "key": "A",
        "text": "Moelle osseuse"
      },
      {
        "key": "B",
        "text": "Thymus"
      },
      {
        "key": "C",
        "text": "Rate"
      },
      {
        "key": "D",
        "text": "Ganglions lymphatiques"
      },
      {
        "key": "E",
        "text": "Amygdales"
      }
    ],
    "correct": [
      "A",
      "B"
    ],
    "feedback": "Selon le corrigé fourni : A. Moelle osseuse / B. Thymus"
  },
  {
    "id": 34,
    "type": "QCM",
    "text": "Parmi les propositions suivantes, lesquelles sont des signes pouvant être observés lors d'une splénomégalie ?",
    "options": [
      {
        "key": "A",
        "text": "Douleurs abdominales"
      },
      {
        "key": "B",
        "text": "Satiété précoce"
      },
      {
        "key": "C",
        "text": "Asymptomatique"
      },
      {
        "key": "D",
        "text": "Hématurie"
      }
    ],
    "correct": [
      "A",
      "B",
      "C"
    ],
    "feedback": "Selon le corrigé fourni : A. Douleurs abdominales / B. Satiété précoce / C. Asymptomatique"
  },
  {
    "id": 35,
    "type": "QCM",
    "text": "Parmi les propositions suivantes concernant le dépistage du cancer, lesquelles sont vraies ?",
    "options": [
      {
        "key": "A",
        "text": "Le dépistage recherche une maladie chez une personne sans symptôme."
      },
      {
        "key": "B",
        "text": "Le frottis cervico-utérin est un examen de dépistage."
      },
      {
        "key": "C",
        "text": "Le dépistage est réalisé uniquement chez les patients présentant des symptômes."
      },
      {
        "key": "D",
        "text": "La cytologie par brossage est un examen peu invasif."
      }
    ],
    "correct": [
      "A",
      "B",
      "D"
    ],
    "feedback": "Selon le corrigé fourni : A. Le dépistage recherche une maladie chez une personne sans symptôme. / B. Le frottis cervico-utérin est un examen de dépistage. / D. La cytologie par brossage est un examen peu invasif."
  },
  {
    "id": 36,
    "type": "QCM",
    "text": "Parmi les propositions suivantes, lesquelles sont vraies :",
    "options": [
      {
        "key": "A",
        "text": "Les leucémies aiguës constituent des urgences thérapeutiques"
      },
      {
        "key": "B",
        "text": "Les leucémies aiguës sont des maladies fréquentes"
      },
      {
        "key": "C",
        "text": "Les leucémies aiguës sont des malades de bon pronostic"
      },
      {
        "key": "D",
        "text": "Les leucémies aiguës sont prises en charge uniquement dans des services spécialisés"
      }
    ],
    "correct": [
      "A",
      "D"
    ],
    "feedback": "Selon le corrigé fourni : A. Les leucémies aiguës constituent des urgences thérapeutiques / D. Les leucémies aiguës sont prises en charge uniquement dans des services spécialisés"
  },
  {
    "id": 37,
    "type": "QCM",
    "text": "Concernant le rôle de l'ACP dans le choix du traitement, quelles propositions sont vraies ?",
    "options": [
      {
        "key": "A",
        "text": "L'ACP permet de déterminer le type précis du cancer."
      },
      {
        "key": "B",
        "text": "L'ACP participe à la classification TNM."
      },
      {
        "key": "C",
        "text": "L'examen extemporané est réalisé pendant une intervention chirurgicale."
      },
      {
        "key": "D",
        "text": "L'ACP n'a aucun rôle dans le choix des traitements."
      }
    ],
    "correct": [
      "A",
      "B",
      "C"
    ],
    "feedback": "Selon le corrigé fourni : A. L'ACP permet de déterminer le type précis du cancer. / B. L'ACP participe à la classification TNM. / C. L'examen extemporané est réalisé pendant une intervention chirurgicale."
  },
  {
    "id": 38,
    "type": "QCM",
    "text": "Parmi les facteurs de risque du cancer du sein, lesquels sont reconnus ?",
    "options": [
      {
        "key": "A",
        "text": "Les antécédents personnels de cancer du sein ou de l'ovaire."
      },
      {
        "key": "B",
        "text": "Les antécédents familiaux de cancer du sein ou de l'ovaire."
      },
      {
        "key": "C",
        "text": "Une mutation des gènes BRCA1 ou BRCA2."
      },
      {
        "key": "D",
        "text": "Une irradiation thoracique à forte dose dans les antécédents."
      },
      {
        "key": "E",
        "text": "La vaccination contre la grippe."
      }
    ],
    "correct": [
      "A",
      "B",
      "C",
      "D"
    ],
    "feedback": "Selon le corrigé fourni : A. Les antécédents personnels de cancer du sein ou de l'ovaire. / B. Les antécédents familiaux de cancer du sein ou de l'ovaire. / C. Une mutation des gènes BRCA1 ou BRCA2. / D. Une irradiation thoracique à forte dose dans les antécédents."
  },
  {
    "id": 39,
    "type": "QCM",
    "text": "Parmi les propositions suivantes, lesquelles correspondent à des situations précancéreuses ?",
    "options": [
      {
        "key": "A",
        "text": "Rectocolite hémorragique (RCH)"
      },
      {
        "key": "B",
        "text": "Infection à HPV"
      },
      {
        "key": "C",
        "text": "Dysplasie du col de l'utérus"
      },
      {
        "key": "D",
        "text": "Fracture du fémur"
      }
    ],
    "correct": [
      "A",
      "B",
      "C"
    ],
    "feedback": "Selon le corrigé fourni : A. Rectocolite hémorragique (RCH) / B. Infection à HPV / C. Dysplasie du col de l'utérus"
  },
  {
    "id": 40,
    "type": "QCM",
    "text": "En termes d'épidémiologie sur le cancer du sein, cochez les réponses vraie(s) ?",
    "options": [
      {
        "key": "A",
        "text": "C 'est le premier cancer en termes d'incidence chez la femme"
      },
      {
        "key": "B",
        "text": "C'est le premier cancer en termes de mortalité chez la femme"
      },
      {
        "key": "C",
        "text": "La nulliparité, le surpoids et l'obésité, la contraception hormonale sont des facteurs de risque de développé le cancer du sein"
      },
      {
        "key": "D",
        "text": "l'âge moyen au diagnostic est de 35 ans"
      },
      {
        "key": "E",
        "text": "Il ne touche jamais les hommes"
      }
    ],
    "correct": [
      "A",
      "B",
      "C"
    ],
    "feedback": "Selon le corrigé fourni : A. C 'est le premier cancer en termes d'incidence chez la femme / B. C'est le premier cancer en termes de mortalité chez la femme / C. La nulliparité, le surpoids et l'obésité, la contraception hormonale sont des facteurs de risque de développé le cancer du sein"
  }
];
const json=(d,status=200,headers={})=>Response.json(d,{status,headers:{'Cache-Control':'no-store',...headers}});
async function sign(value,secret){let k=await crypto.subtle.importKey('raw',new TextEncoder().encode(secret),{name:'HMAC',hash:'SHA-256'},false,['sign']);return Array.from(new Uint8Array(await crypto.subtle.sign('HMAC',k,new TextEncoder().encode(value)))).map(x=>x.toString(16).padStart(2,'0')).join('')}
async function isAdmin(req,env){let c=req.headers.get('Cookie')?.match(/ue29exam1admin=([^;]+)/)?.[1];if(!c||!env.ADMIN_PASSWORD)return false;let [expiry,sig]=c.split('.');return Number(expiry)>Date.now()&&sig===await sign(expiry,env.ADMIN_PASSWORD)}
async function objects(env,prefix){let all=[],cursor;do{const l=await env.BUCKET.list({prefix,cursor});all.push(...await Promise.all(l.objects.map(o=>readObject(env,o.key))));cursor=l.truncated?l.cursor:undefined}while(cursor);return all.filter(Boolean)}
async function rows(env){const saved=await objects(env,'submissions/'),byId=new Map(saved.map(r=>[r.id,{...r,status:'completed',answered:QUESTIONS.filter(q=>(r.answers[q.id]||[]).length).length}]));for(const a of await objects(env,'attempts/')){if(!byId.has(a.id))byId.set(a.id,makeRow(a,false))}return [...byId.values()].sort((a,b)=>b.created_at.localeCompare(a.created_at))}
const equal=(a,b)=>JSON.stringify([...a].sort())===JSON.stringify([...b].sort());
export default {async fetch(req,env){try{const path=new URL(req.url).pathname;const handled=await attemptRoutes(req,env,path);if(handled)return handled;if(assets[path])return new Response(assets[path][0],{headers:{'Content-Type':assets[path][1]}});
if(path==='/api/questions')return json(QUESTIONS.map(({id,type,text,options})=>({id,type,text,options})));
if(path==='/api/admin/login'&&req.method==='POST'){let d=await req.json();if(!env.ADMIN_PASSWORD||d.password!==env.ADMIN_PASSWORD)return json({error:'Mot de passe incorrect.'},401);let exp=String(Date.now()+8*3600000);return json({ok:true},200,{'Set-Cookie':`ue29exam1admin=${exp}.${await sign(exp,env.ADMIN_PASSWORD)}; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=28800`})}
if(path==='/api/admin/logout')return json({ok:true},200,{'Set-Cookie':'ue29exam1admin=; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=0'});
if(path==='/api/admin/me')return json({admin:await isAdmin(req,env)});
if(path.startsWith('/api/admin/')){if(!await isAdmin(req,env))return json({error:'Accès formateur requis.'},401);if(path.endsWith('/questions'))return json(QUESTIONS);let data=await rows(env);if(path.endsWith('/results'))return json({results:data});if(path.endsWith('/export.csv')||path.endsWith('/export.xlsx'))return exportData(data,path.endsWith('.xlsx'));}
if(path==='/api/submit'&&req.method==='POST'){const d=await req.json(),a=await readObject(env,'attempts/'+d.attempt_token+'.json');if(!a)return json({error:'Tentative invalide'},409);if(a.submitted){const row=await readObject(env,'submissions/'+a.id+'.json');return json(withReview(row))}if(!a.deadline||Date.now()<=a.deadline+5000)a.answers=cleanAnswers(d.answers);return json(await finishAttempt(env,a));}
return json({error:'Page introuvable'},404)}catch(e){return json({error:'Erreur du serveur. Réessayez.'},500)}}};
const xml=s=>String(s??'').replace(/[<>&"']/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&apos;'}[c]));
function zip(files){let chunks=[],central=[],offset=0;const enc=new TextEncoder();const header=(n)=>new DataView(new ArrayBuffer(n));function crc(bytes){let c=0xffffffff;for(let b of bytes){c^=b;for(let i=0;i<8;i++)c=(c>>>1)^((c&1)?0xedb88320:0)}return(c^0xffffffff)>>>0}for(let [name,content]of Object.entries(files)){let n=enc.encode(name),b=enc.encode(content),c=crc(b),h=header(30);h.setUint32(0,0x04034b50,true);h.setUint16(4,20,true);h.setUint32(14,c,true);h.setUint32(18,b.length,true);h.setUint32(22,b.length,true);h.setUint16(26,n.length,true);chunks.push(new Uint8Array(h.buffer),n,b);let z=header(46);z.setUint32(0,0x02014b50,true);z.setUint16(4,20,true);z.setUint16(6,20,true);z.setUint32(16,c,true);z.setUint32(20,b.length,true);z.setUint32(24,b.length,true);z.setUint16(28,n.length,true);z.setUint32(42,offset,true);central.push(new Uint8Array(z.buffer),n);offset+=30+n.length+b.length}let size=central.reduce((s,b)=>s+b.length,0),e=header(22);e.setUint32(0,0x06054b50,true);e.setUint16(8,Object.keys(files).length,true);e.setUint16(10,Object.keys(files).length,true);e.setUint32(12,size,true);e.setUint32(16,offset,true);return new Blob([...chunks,...central,e.buffer])}
function exportData(data,xlsx){let matrix=[['ID','Date UTC','Nom','Prénom','Groupe','Score','Total','Note /20','Durée (s)','État','Questions renseignées',...QUESTIONS.map(q=>'Q'+q.id+' réponse'),...QUESTIONS.map(q=>'Q'+q.id+' résultat')],...data.map(r=>[r.id,r.created_at,r.nom,r.prenom,r.groupe,r.score,r.total,r.score20,r.duration_seconds,r.status==='in_progress'?'En cours — note provisoire':'Terminée',r.answered??QUESTIONS.length,...QUESTIONS.map(q=>(r.answers[q.id]||[]).join(', ')),...QUESTIONS.map(q=>Number(equal(r.answers[q.id]||[],q.correct)))])];if(!xlsx)return new Response('\ufeff'+matrix.map(r=>r.map(x=>'"'+String(x).replace(/"/g,'""')+'"').join(';')).join('\r\n'),{headers:{'Content-Type':'text/csv; charset=utf-8','Content-Disposition':'attachment; filename=resultats_quiz.csv'}});let sheet='<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetData>'+matrix.map(r=>'<row>'+r.map(x=>typeof x==='number'?`<c><v>${x}</v></c>`:`<c t="inlineStr"><is><t>${xml(x)}</t></is></c>`).join('')+'</row>').join('')+'</sheetData></worksheet>';let files={'[Content_Types].xml':'<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/></Types>','_rels/.rels':'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>','xl/workbook.xml':'<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets><sheet name="Résultats" sheetId="1" r:id="rId1"/></sheets></workbook>','xl/_rels/workbook.xml.rels':'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/></Relationships>','xl/worksheets/sheet1.xml':sheet};return new Response(zip(files),{headers:{'Content-Type':'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet','Content-Disposition':'attachment; filename=resultats_quiz.xlsx'}})}
const defaultSettings={timed:false,minutes:30,max_attempts:0,allow_resume:true};
async function readObject(env,key){let o=await env.BUCKET.get(key);return o?JSON.parse(await o.text()):null}
async function attemptRoutes(req,env,path){
if(path==='/api/settings'||path==='/api/admin/settings'){if(path.includes('/admin/')&&!await isAdmin(req,env))return json({error:'Accès formateur requis.'},401);if(req.method==='POST'){let s=await req.json();if(typeof s.timed!=='boolean'||typeof s.allow_resume!=='boolean'||!Number.isInteger(s.minutes)||s.minutes<1||s.minutes>240||!Number.isInteger(s.max_attempts)||s.max_attempts<0||s.max_attempts>100)return json({error:'Durée : 1 à 240 minutes. Tentatives : 0 à 100.'},400);await env.BUCKET.put('config/settings.json',JSON.stringify({timed:s.timed,minutes:s.minutes,max_attempts:s.max_attempts,allow_resume:s.allow_resume}));return json({ok:true})}return json(await readObject(env,'config/settings.json')||defaultSettings)}
if(path==='/api/start'&&req.method==='POST'){let d=await req.json(),nom=String(d.nom||'').trim(),prenom=String(d.prenom||'').trim();if(nom.length<2||nom.length>80||prenom.length<2||prenom.length>80)return json({error:'Nom et prénom obligatoires.'},400);const identity=(nom+'|'+prenom).normalize('NFKC').toLocaleLowerCase('fr').replace(/\s+/g,' ');let settings=await readObject(env,'config/settings.json')||defaultSettings;let previous=d.token?await readObject(env,'attempts/'+d.token+'.json'):null;if(previous&&!previous.submitted&&previous.identity===identity&&previous.allow_resume){return json(previous)}let count=0,cursor;do{let l=await env.BUCKET.list({prefix:'attempts/',cursor});for(let o of l.objects){let a=await readObject(env,o.key);if(a.identity===identity)count++}cursor=l.truncated?l.cursor:undefined}while(cursor);let old=(await rows(env)).filter(r=>(r.nom+'|'+r.prenom).normalize('NFKC').toLocaleLowerCase('fr').replace(/\s+/g,' ')===identity);let attemptSubmissionIds=new Set();cursor=undefined;do{let l=await env.BUCKET.list({prefix:'attempts/',cursor});for(let o of l.objects){let a=await readObject(env,o.key);attemptSubmissionIds.add(a.id)}cursor=l.truncated?l.cursor:undefined}while(cursor);count+=old.filter(r=>!attemptSubmissionIds.has(r.id)).length;if(settings.max_attempts&&count>=settings.max_attempts)return json({error:'Nombre maximal de tentatives atteint. Contactez votre formateur.'},403);let now=Date.now(),a={token:crypto.randomUUID(),id:now*1000+crypto.getRandomValues(new Uint16Array(1))[0]%1000,identity,nom,prenom,started_at:now,deadline:settings.timed?now+settings.minutes*60000:null,allow_resume:settings.allow_resume,answers:{},submitted:false};await env.BUCKET.put('attempts/'+a.token+'.json',JSON.stringify(a));return json(a)}
if(path==='/api/progress'&&req.method==='POST'){const d=await req.json(),a=await readObject(env,'attempts/'+d.token+'.json');if(!a)return json({error:'Tentative invalide'},409);if(a.submitted)return json({ok:true,completed:true,result:withReview(await readObject(env,'submissions/'+a.id+'.json'))});if(a.deadline&&Date.now()>a.deadline)return json({ok:true,completed:true,result:await finishAttempt(env,a)});a.answers=cleanAnswers(d.answers);a.confirmed=QUESTIONS.filter(q=>(d.confirmed||[]).includes(q.id)&&(a.answers[q.id]||[]).length>0).map(q=>q.id);a.current=Number.isInteger(d.current)?Math.max(0,Math.min(QUESTIONS.length-1,d.current)):0;a.updated_at=new Date().toISOString();if(a.confirmed.length===QUESTIONS.length)return json({ok:true,completed:true,result:await finishAttempt(env,a)});await env.BUCKET.put('attempts/'+a.token+'.json',JSON.stringify(a));return json({ok:true,completed:false,updated_at:a.updated_at})}

return null}

function cleanAnswers(input){if(!input||typeof input!=='object'||Array.isArray(input)||JSON.stringify(input).length>30000)throw Error('Réponses invalides');const answers={};for(const q of QUESTIONS){const a=input[q.id]||[];if(!Array.isArray(a)||a.some(v=>!q.options.some(o=>o.key===v))||new Set(a).size!==a.length||(q.type==='QCS'&&a.length>1))throw Error('Réponse invalide');answers[q.id]=a}return answers}
function makeRow(a,completed){const answers=a.answers||{},score=QUESTIONS.filter(q=>equal(answers[q.id]||[],q.correct)).length;return {id:a.id,nom:a.nom,prenom:a.prenom,groupe:'',created_at:completed?new Date().toISOString():new Date(a.started_at).toISOString(),updated_at:a.updated_at||new Date(a.started_at).toISOString(),score,total:QUESTIONS.length,score20:Math.round(score*2000/QUESTIONS.length)/100,duration_seconds:Math.max(0,Math.round((Math.min(Date.now(),a.deadline||Date.now())-a.started_at)/1000)),answers,status:completed?'completed':'in_progress',answered:QUESTIONS.filter(q=>(answers[q.id]||[]).length).length}}
function withReview(row){return {...row,review:QUESTIONS.map(q=>({...q,selected:row.answers[q.id]||[],success:equal(row.answers[q.id]||[],q.correct)}))}}
async function finishAttempt(env,a){const existing=await readObject(env,'submissions/'+a.id+'.json');if(existing)return withReview(existing);const row=makeRow(a,true);await env.BUCKET.put('submissions/'+a.id+'.json',JSON.stringify(row));a.submitted=true;await env.BUCKET.put('attempts/'+a.token+'.json',JSON.stringify(a));return withReview(row)}
