import { Bookmark } from "lucide-react"

const Card = () => {
  return (
     <div className="card">
        <div className="top">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/d/de/Amazon_icon.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original"
            alt="amazon logo"
          />
          <button>
            save <Bookmark />
          </button>
        </div>
        <div className="center">
          <h3>
            Amazon <span>5 Days Ago</span>
          </h3>
          <h2>Senior UI/UX Designer</h2>
          <div>
            <h4>Part-Time</h4>
            <h4>Senior Level</h4>
          </div>
        </div>

        <div className="bottom">
          <div>
            <h3>$140</h3>
            <p>Mumbai,India</p>
          </div>
          <button>Apply Now</button>
        </div>
      </div>
  )
}

export default Card