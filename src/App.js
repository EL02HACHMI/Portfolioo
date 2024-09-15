import Midbar from "./components/Midbar";
import Sidebar from "./components/Sidebar";
import styled from 'styled-components';
import { AppProvider } from './Api/AppContext';

// #0A0F27  #001952  #043775  #12769E #FCF6F3
const Container = styled.div`
  width: 100vw;
  height: 100vh;
  padding: 0;
  margin: 0;
  box-sizing: border-box;
  color: white;
  display: flex;
  font-family: 'Poppins',sans-serif;
  background-color: #001952;
`;

const Wrapper = styled.div`
  display: flex;  
  height: 100%;
  width: 100%;
`;



const Left = styled.div`
    flex: 1; 
    height: 100%;
    width: 100%;
`;

const Right = styled.div`
   flex: 3;   
   height: 100%;
   width: 100%;
`;


function App() {
  return (
    <AppProvider>
      <Container>
        <Wrapper>
          <Left>
            <Sidebar />
          </Left>
          <Right>
            <Midbar />
          </Right>
        </Wrapper>
      </Container>
    </AppProvider>
  );
}

export default App;
