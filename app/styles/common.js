import styled from 'styled-components'

export const SudokuBoardContainer = styled.div`
  display:grid;
  grid-template-columns: repeat(3, 150px);
  margin: 0px;
  width: fit-content;
  height: fit-content;
`;
export const SudokuBoxContainer = styled.div`
  display:grid;
  grid-template-columns: repeat(3, 50px);
   margin: 0px;
  border:solid;
  width: 150px;
  height: 150px;
`;


export const SudokuTile = styled.div`

  border:solid;
  border-width:1px;
  margin: 0px;
  display: flex;
  width: 50px;
  height: 50px;
  align-items: center;
  justify-content: center;
`;


