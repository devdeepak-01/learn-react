import Card from "./components/Card"


const App = () => {
  return (
    <div className="parent">
    
    <Card  user="Deepak Singh" age={24} img="https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" />
    <Card  user="Aman" age={18} img="https://images.unsplash.com/photo-1506863530036-1efeddceb993?q=80&w=1044&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"/>
    </div>
  )
}

export default App