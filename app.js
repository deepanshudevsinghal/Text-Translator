const {useState, useRef} = React;

function App(){

  const [text,setText] = useState("");
  const [translated,setTranslated] = useState("");
  const [loading,setLoading] = useState(false);
  const langRef = useRef("hi");


  const translateText = async () => {

  if(text===""){
    alert("Please enter text");
    return;
  }

  setLoading(true);

  try{

    // 1️⃣ GOOGLE TRY
    const googleRes = await fetch(
      `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=${langRef.current}&dt=t&q=${encodeURIComponent(text)}`
    );

    const googleData = await googleRes.json();
    let result = googleData[0][0][0];

    // 2️⃣ अगर translation same hai → fallback API use karo
    if(result.toLowerCase() === text.toLowerCase()){

      const backupRes = await fetch(
        `https://api.mymemory.translated.net/get?q=${text}&langpair=en|${langRef.current}`
      );

      const backupData = await backupRes.json();
      result = backupData.responseData.translatedText;
    }

    setTranslated(result);

  }
  catch(err){
    alert("Translation failed");
  }

  setLoading(false);
}; 

  const copyText = ()=>{
    navigator.clipboard.writeText(translated);
    alert("Copied!");
  }

  return(
    <div className="container py-5">

      <h1 className="text-center mb-4 fw-bold text-info">
        🌍 AI Text Translator
      </h1>

      <div className="row justify-content-center">
        <div className="col-md-8">

          <div className="card p-4 shadow-lg bg-dark">

            <textarea 
              className="form-control mb-3"
              rows="4"
              placeholder="Enter English text..."
              onChange={(e)=>setText(e.target.value)}
            />

           <select 
             className="form-select mb-3"
             onChange={(e)=>langRef.current = e.target.value}
           >
             <option value="hi">Hindi</option>
             <option value="fr">French</option>
             <option value="es">Spanish</option>
             <option value="de">German</option>
             <option value="ja">Japanese</option>
             <option value="it">Italian</option>
             <option value="ru">Russian</option>
             <option value="zh-CN">Chinese</option>
             <option value="ar">Arabic</option>
           </select>

            <button 
              onClick={translateText}
              className="btn btn-info w-100 mb-3"
            >
              Translate
            </button>

            {loading && 
              <div className="text-center">
                <div className="spinner-border text-info"></div>
              </div>
            }

            {translated && (
              <div className="mt-3">
                <h5>Translated Text:</h5>
                <div className="bg-secondary p-3 rounded">
                  {translated}
                </div>

                <button 
                  onClick={copyText}
                  className="btn btn-success mt-3"
                >
                  Copy Text
                </button>
              </div>
            )}

          </div>
        </div>
      </div>

    </div>
  )
}

ReactDOM.createRoot(document.getElementById("root")).render(<App/>);