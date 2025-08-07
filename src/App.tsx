import { useState, useEffect } from "react";
import { Howl } from 'howler'; // Import Howl

type NodeID = string;

type QuestionNode = {
  text: string;
  options: { [key: NodeID]: string };
};

type ResultNode = {
  text: string;
  description?: string;
  options?: undefined;
};

type DecisionTree = {
  [key: NodeID]: QuestionNode | ResultNode;
};

const decisionTree: DecisionTree = {
  // ... (your existing decisionTree data) ...
  start: {
    text: "Vorresti che il tuo personaggio lanciasse incantesimi, combattesse senza incantesimi o un mix delle due?",
    options: {
      "1": "Lancia incantesimi",
      "2": "Combatte senza incantesimi",
      "3": "Mix dei due",
    },
  },
  // Path 1 - Magic
  "1": {
    text: "Il tuo personaggio ha dedicato tutta la sua vita a questa magia o è qualcosa che gli viene più naturale?",
    options: {
      "4": "Tutta la vita",
      "5": "Gli viene naturale",
    },
  },
  "4": {
    text: "Il tuo personaggio si concentra di più sul suo credo o sui suoi studi?",
    options: {
      "6": "Credo",
      "7": "Studi",
    },
  },
  "6": {
    text: "Il suo credo è uno di fede e religione o uno di asservimento e di ricerca di potere?",
    options: {
      end1: "Fede e religione",
      end2: "Asservimento e potere",
    },
  },
  "7": {
    text: "Il tuo personaggio preferisce essere il più versatile possibile o concentrarsi sugli incantesimi più potenti?",
    options: {
      end3: "Versatile",
      end4: "Incantesimi potenti",
    },
  },
  "5": {
    text: "Il tuo personaggio preferisce conoscere una grande quantità di incantesimi tra cui scegliere ogni giorno o pochi incantesimi che può usare a piacimento?",
    options: {
      "25": "Grande quantità tra cui scegliere",
      "26": "Pochi ma illimitati",
    },
  },
  "25": {
    text: "Il tuo personaggio preferisce essere più versatile o più diretto e distruttivo?",
    options: {
      end5: "Versatile",
      end6: "Diretto e distruttivo",
    },
  },
  "26": {
    text: "Il tuo personaggio è più affine a creature di altri mondi o ai potenti draghi?",
    options: {
      end7: "Creature di altri mondi",
      end8: "Potenti draghi",
    },
  },

  // Path 2 - No Magic
  "2": {
    text: "Che tipo di armi utilizza il tuo personaggio? A lungo raggio, combattimento ravvicinato o preferisce non usare armi?",
    options: {
      "8": "Lungo raggio",
      "9": "Combattimento ravvicinato",
      "10": "Non usa armi",
    },
  },
  "8": {
    text: "Il tuo personaggio vorrebbe avere un compagno animale?",
    options: {
      end9: "Sì",
      "12": "No",
    },
  },
  "12": {
    text: "Al tuo personaggio piace avere tante opzioni diverse in combattimento o preferisce specializzarsi su una singola cosa?",
    options: {
      "30": "Tante opzioni",
      "29": "Specializzarsi",
    },
  },
  "30": {
    text: "Il tuo personaggio preferisce uno stile pesante e resistente, mobile e atletico o uno versatile?",
    options: {
      end10: "Pesante e resistente",
      end11: "Mobile e atletico",
      end12: "Versatile",
    },
  },
  "29": {
    text: "Il tuo personaggio usa tecniche e strategie o abilità e forza?",
    options: {
      "44": "Strategie",
      end15: "Abilità e forza",
    },
  },
  "44": {
    text: "Usa le sue capacità per battere l'avversario o per guidare il gruppo?",
    options: {
      end13: "Battere l'avversario",
      end14: "Guidare il gruppo",
    },
  },
  "9": {
    text: "Il tuo personaggio combatte in modo normale o con trucchi sporchi/brutali?",
    options: {
      "13": "Normale",
      "14": "Trucchi sporchi",
    },
  },
  "13": {
    text: "Tante opzioni o specializzazione?",
    options: {
      "30": "Tante opzioni",
      "29": "Specializzarsi",
    },
  },
  "14": {
    text: "Combattimento con forza bruta o sottile e preciso?",
    options: {
      end16: "Forza bruta",
      end17: "Sottile e preciso",
    },
  },
  "10": {
    text: "Usa arti marziali o mezzi ferali?",
    options: {
      end18: "Arti marziali",
      end19: "Mezzi ferali",
    },
  },

  // Path 3 - Mix
  "3": {
    text: "Il tuo personaggio combatte più con la magia o in altri modi?",
    options: {
      "17": "Magia",
      "18": "Altri modi",
    },
  },
  "17": {
    text: "Più vicino alla vita di città o alla natura?",
    options: {
      "19": "Città",
      "20": "Natura",
    },
  },
  "19": {
    text: "Fa un po’ tutto o ha interessi specifici?",
    options: {
      end20: "Un po’ tutto",
      "34": "Interessi specifici",
    },
  },
  "34": {
    text: "Gli piace più l’arte, la scienza o il combattimento?",
    options: {
      end21: "Arte",
      end22: "Scienza",
      "39": "Combattimento",
    },
  },
  "39": {
    text: "Combattimento diretto o con sotterfugi?",
    options: {
      end23: "Diretto",
      end24: "Sotterfugi",
    },
  },
  "20": {
    text: "Ha un legame più con gli elementi o con gli animali?",
    options: {
      end25: "Elementi",
      end26: "Animali",
    },
  },
  "18": {
    text: "Si concentra su credo, studi o poteri?",
    options: {
      end27: "Credo",
      end28: "Studi",
      end29: "Poteri",
    },
  },

  // Results
  end1: { text: "Chierico", description: "Incantatore divino legato a una divinità, guarisce e combatte il male o semina il terrore con i suoi poteri necromantici." },
  end2: { text: "Binder", description: "Invoca poteri da entità demoniache con cui stringe patti temporanei." },
  end3: { text: "Archivista", description: "Incantatore divino che apprende una grande varietà di magie tramite studio e disciplina." },
  end4: { text: "Mago", description: "Maestro degli incantesimi arcani ottenuti attraverso studio e disciplina." },
  end5: { text: "Psion", description: "Usa la forza della mente per manipolare la realtà intorno a sé." },
  end6: { text: "Stregone", description: "Incantatore che lancia potenti magie arcane con spontaneità." },
  end7: { text: "Warlock", description: "Incantatore che ottiene i suoi poteri soprannaturali da un patto con entità extraplanari." },
  end8: { text: "Dragonfire Adept", description: "Incantatore con poteri draconici, usa soffio draconico e magie legate ai draghi." },
  end9: { text: "Ranger", description: "Combattente esperto nella natura e nell'esplorazione, assieme al suo compagno animale." },
  end10: { text: "Crusader", description: "Guerriero pesante guidato da ideali, usa manovre e tattiche per resistere ai colpi e rispondere con forza." },
  end11: { text: "Swordsage", description: "Maestro delle arti marziali mistiche, agile e strategico." },
  end12: { text: "Warblade", description: "Guerriero disciplinato che usa le sue conoscenze delle armi per dominare in combattimento." },
  end13: { text: "Swashbuckler", description: "Duellante elegante e intelligente, abile nel combattimento acrobatico e preciso." },
  end14: { text: "Maresciallo", description: "Leader carismatico che guida il gruppo con tattiche e ispirazione." },
  end15: { text: "Guerriero", description: "Esperto di stili di combattimento e delle armi, ciascuno si specializza come vuole." },
  end16: { text: "Barbaro", description: "Combattente brutale che entra in furia per aumentare la propria forza." },
  end17: { text: "Ladro", description: "Abile in sotterfugi, trappole e attacchi precisi, sfrutta la sorpresa per sconfiggere i nemici." },
  end18: { text: "Monaco", description: "Maestro delle arti marziali, combatte a mani nude con velocità e disciplina." },
  end19: { text: "Totemist", description: "Usa l’essenza delle creature magiche per ottenere poteri mistici e trasformare il suo corpo." },
  end20: { text: "Factotum", description: "Versatile tuttofare, capace di usare abilità, incantesimi e trucchi." },
  end21: { text: "Bardo", description: "Incantatore e artista, supporta il gruppo con musica e magia." },
  end22: { text: "Artefice", description: "Esperto di oggetti magici e tecnologia arcana, crea e modifica strumenti, armi e armature." },
  end23: { text: "Mago combattente", description: "Unisce incantesimi spontanei e armi, abile sia nella magia che nel corpo a corpo." },
  end24: { text: "Beguiler", description: "Illusionista e manipolatore, specializzato in inganno e sotterfugi per colpire il suo avversario." },
  end25: { text: "Shugenja", description: "Incantatore divino naturale, legato agli elementi e al loro potere." },
  end26: { text: "Druido", description: "Protettore della natura, può trasformarsi in animali e lanciare incantesimi naturali." },
  end27: { text: "Paladino", description: "Guerriero sacro, incarna giustizia e bontà con i suoi poteri divini." },
  end28: { text: "Duskblade", description: "Combina incantesimi arcani e attacchi fisici in un’unica forma di combattimento." },
  end29: { text: "Guerriero psionico", description: "Usa la forza della sua mente per potenziare i propri attacchi fisici e dominare i suoi avversari." },
};

const buttonStyle = {
  fontSize: "1em",
  padding: "8px 16px",
  margin: "4px",
  borderRadius: "4px",
  border: "none",
  backgroundColor: "#4CAF50",
  color: "white",
  cursor: "pointer",
};

const goBackButtonStyle = {
  fontSize: "0.8em",
  padding: "6px 12px",
  margin: "8px",
  borderRadius: "4px",
  border: "1px solid #ccc",
  backgroundColor: "transparent",
  cursor: "pointer",
};

export default function App() {
  const [currentNode, setCurrentNode] = useState<NodeID>("start");
  const [showStartScreen, setShowStartScreen] = useState(true);
  const [history, setHistory] = useState<NodeID[]>(["start"]);
  const [optionClickSound, setOptionClickSound] = useState<Howl | null>(null);
  const [resultSound, setResultSound] = useState<Howl | null>(null); // State for the result sound
  const node = decisionTree[currentNode];

  const resultSoundPath = '/assets/ding.mp3'; // Path to the single result sound - DING.MP3

  useEffect(() => {
    // Load the option click sound
    const newOptionClickSound = new Howl({
      src: ['/assets/click.mp3'], // Replace with your option click sound
      preload: true,
    });
    setOptionClickSound(newOptionClickSound);

    // Load the result sound
    const newResultSound = new Howl({
      src: [resultSoundPath],
      preload: true,
      onload: () => {
        console.log("Result sound loaded successfully");
      },
      onloaderror: (soundId, error) => {
        console.error("Error loading result sound:", error);
      },
      onplayerror: (soundId, error) => {
        console.error("Error playing result sound:", error);
      }
    });
    setResultSound(newResultSound);

    return () => {
      if (newOptionClickSound) newOptionClickSound.unload();
      if (newResultSound) newResultSound.unload();
    };
  }, [resultSoundPath]); // Only re-run if resultSoundPath changes (it won't in this case)

  // Effect to play the result sound
  useEffect(() => {
    if (!node?.options && resultSound) { // Check if it's a result node AND the sound is loaded
      console.log("Playing result sound");
      resultSound.play();
    }
  }, [node, resultSound]); // Depend on node and resultSound

  const restart = () => {
    setCurrentNode("start");
    setHistory(["start"]);
  };

  const restartFromBeginning = () => {
    setCurrentNode("start");
    setShowStartScreen(true);
    setHistory(["start"]);
  };

  const goToPreviousNode = () => {
    if (history.length > 1) {
      const newHistory = [...history];
      newHistory.pop();
      const previousNode = newHistory[newHistory.length - 1];
      setCurrentNode(previousNode);
      setHistory(newHistory);
    }
  };

  const handleOptionClick = (nextId: NodeID) => {
    setCurrentNode(nextId);
    setHistory([...history, nextId]);

    if (optionClickSound) {
      optionClickSound.play();
    }
  };

  if (showStartScreen) {
    return (
      <div
        className="fantasy-container"
        style={{
          maxWidth: 650,
          margin: "40px auto",
          padding: 48,
          textAlign: "center",
        }}
      >
        <h1 style={{ fontSize: "3.5em", marginBottom: 32 }}>
          Trova la tua classe
        </h1>
        <p style={{ fontSize: "1.3em", marginBottom: 32, lineHeight: 1.6 }}>
          Scopri quale classe di Dungeons & Dragons si adatta meglio al tuo stile di gioco
        </p>
        <button
          onClick={() => {
            setShowStartScreen(false);
          }}
          style={buttonStyle}
        >
          Inizia l'Avventura
        </button>
      </div>
    );
  }

  console.log("Current Node:", currentNode);

  if (!node) {
    return (
      <div style={{ padding: 20 }}>
        <p>Errore: nodo non trovato</p>
        <button onClick={restart} style={buttonStyle}>Ricomincia</button>
      </div>
    );
  }

  if (!node.options) {
    console.log("Rendering result screen");

    return (
      <div
        className="result-container"
        style={{
          maxWidth: 650,
          margin: "40px auto",
          padding: 32,
          textAlign: "center",
        }}
      >
        <div style={{ fontSize: 48, marginBottom: 16 }}>⚔️</div>
        <h2 className="result-title">La tua classe: {node.text}</h2>
        {"description" in node && (
          <p className="result-description">
            {node.description}
          </p>
        )}
        <button
          className="restart-button"
          onClick={restartFromBeginning}
          style={buttonStyle}
        >
          Ricomincia l'Avventura
        </button>
      </div>
    );
  }

  return (
    <div
      className="fantasy-container"
      style={{
        maxWidth: 650,
        margin: "40px auto",
        padding: 32,
        textAlign: "center",
      }}
    >
      <h2 style={{ marginBottom: 24, fontSize: "1.6em" }}>{node.text}</h2>
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        {Object.entries(node.options).map(([nextId, optionText]) => (
          <button
            key={nextId}
            onClick={() => handleOptionClick(nextId)}
            style={buttonStyle}
          >
            {optionText}
          </button>
        ))}
      </div>
      {history.length > 1 && (
        <button
          onClick={goToPreviousNode}
          className="go-back-button"
          style={goBackButtonStyle}
        >
          Go Back
        </button>
      )}
    </div>
  );
}