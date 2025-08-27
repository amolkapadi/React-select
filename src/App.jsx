import AsyncSelectInput from "./Component/AsyncSelectInput/AsyncSelectInput"
import CreatableSelectInput from "./Component/CreatableSelectInput/CreatableSelectInput"
import CustomStyles from "./Component/CustomStyles/CustomStyles"
import Disable from "./Component/Disable/Disable"
import ReactSelect from "./Component/ReactSelect/ReactSelect"
import Multiselect from './Component/Multiselect/Multiselect'
function App() {

  return (
    <>
      <CreatableSelectInput />
      <Multiselect />
      <ReactSelect />
      <Disable />
      <CustomStyles />
      <AsyncSelectInput />
    </>
  )
}

export default App
