'use client'
import React, { useEffect, useState } from 'react'
import styled from 'styled-components'
import { SudokuBoardContainer, SudokuBoxContainer, SudokuTile } from "../common"
import Block from './Block'

export default function Sudoku() {

    const [sudokuBoard, setSudokuBoard] = useState(Array.from({ length: 9 }, (_, i) => Array(9).fill(i)))




    let exampleBoard = [[6, 9, 4, 8, 1, 5, 3, 2, 7],
    [3, 7, 8, 6, 2, 4, 5, 1, 9],
    [2, 5, 1, 7, 9, 3, 6, 4, 8],
    [5, 8, 3, 7, 4, 9, 2, 6, 1],
    [4, 6, 2, 8, 3, 1, 9, 5, 7],
    [1, 7, 9, 5, 6, 2, 8, 3, 4],
    [1, 7, 6, 9, 5, 8, 4, 3, 2],
    [2, 9, 3, 1, 4, 6, 7, 8, 5],
    [4, 8, 5, 3, 2, 7, 9, 1, 6]]

    let exampleBoard2 = [['', '', 4, '', '', '', '', '', ''],
    [3, 7, 8, 6, 2, 4, 5, 1, 9],
    [2, 5, 1, 7, 9, 3, 6, 4, 8],
    [5, 8, 3, 7, 4, 9, 2, 6, 1],
    [4, 6, 2, 8, 3, 1, 9, 5, 7],
    [1, 7, 9, 5, 6, 2, 8, 3, 4],
    [1, 7, 6, 9, 5, 8, 4, 3, 2],
    [2, 9, 3, 1, 4, 6, 7, 8, 5],
    [4, 8, 5, 3, 2, 7, 9, 1, 6]]


    useEffect(() => {

        setSudokuBoard(exampleBoard)

        // console.log(validHandler(exampleBoard2))

        // GENERATE BOARD 
        setSudokuBoard(boardMaker())
        // ENSURE VALID 

        // REMOVE SOME 


    }, [])

    function validHandler(boxes: any[][]): boolean {

        function hasDuplicates(values: any[]): boolean {
            const filtered = values.filter(val => val !== 0 && val !== '');

            let filterSet = new Set(filtered)


            return new Set(filtered).size !== filtered.length;
        }

        // Check all boxes (already given)
        for (let i = 0; i < 9; i++) {
            if (hasDuplicates(boxes[i])) return false;
        }


        // Check all rows
        for (let row = 0; row < 9; row++) {
            const rowValues: number[] = [];
            for (let box = 0; box < 9; box++) {
                const boxRow = Math.floor(row / 3) * 3 + Math.floor(box / 3);
                const posInBox = (row % 3) * 3 + (box % 3);
                rowValues.push(boxes[boxRow][posInBox]);
            }
            if (hasDuplicates(rowValues)) return false;
        }

        // Check all columns
        for (let col = 0; col < 9; col++) {
            const colValues: number[] = [];
            for (let box = 0; box < 9; box++) {
                const boxCol = (col % 3) * 3 + Math.floor(box / 3);
                const posInBox = Math.floor(col / 3) * 3 + (box % 3);
                colValues.push(boxes[boxCol][posInBox]);
            }
            if (hasDuplicates(colValues)) return false;
        }

        return true;
    }

    function generateBoard() {
        let sudokuArray = [1, 2, 3, 4, 5, 6, 7, 8, 9]
        let board = structuredClone(sudokuBoard)
        function shuffle(array: number[]) {
            array.sort(() => Math.random() - 0.5);
        }

        for (let i = 0; i < 9; i++) {
            shuffle(sudokuArray)
            for (let e = 0; e < 9; e++) {
                board[i][e] = sudokuArray[e]
                let valid = validHandler(board)
            }


        }

        setSudokuBoard(board)



    }

    function shuffler(array: number[]) {
        let shuffled = array
            .map(value => ({ value, sort: Math.random() }))
            .sort((a, b) => a.sort - b.sort)
            .map(({ value }) => value)

        return shuffled
    }

    function boardMaker() {

        let boardSolution = [
            ["", "", "", "", "", "", "", "", ""],
            ["", "", "", "", "", "", "", "", ""],
            ["", "", "", "", "", "", "", "", ""],
            ["", "", "", "", "", "", "", "", ""],
            ["", "", "", "", "", "", "", "", ""],
            ["", "", "", "", "", "", "", "", ""],
            ["", "", "", "", "", "", "", "", ""],
            ["", "", "", "", "", "", "", "", ""],
            ["", "", "", "", "", "", "", "", ""],
        ]
        let array = [...Array(81).keys()]
        let nums = [1, 2, 3, 4, 5, 6, 7, 8, 9]
        let shuffledNums = shuffler(nums)
        let num
        let x
        let y
        let f = 0
        let s = 0

        for (let i = 0; i != 81; i++) {
            num = array[i]
            f++
            y = Math.floor(num / 9)
            x = num - (y * 9)

            for (let e = 0; e != 9; e++) {
                boardSolution[y][x] = shuffledNums[e]

                if (validHandler(boardSolution)) {

                    break
                }
            }
            if (f > 2000) {
                break
            }
            if (!validHandler(boardSolution)) {
                s++
                console.log("Total I 's:", f, "ya boy failed:  ", s, boardSolution)
                i = -1
                boardSolution = [
                    ["", "", "", "", "", "", "", "", ""],
                    ["", "", "", "", "", "", "", "", ""],
                    ["", "", "", "", "", "", "", "", ""],
                    ["", "", "", "", "", "", "", "", ""],
                    ["", "", "", "", "", "", "", "", ""],
                    ["", "", "", "", "", "", "", "", ""],
                    ["", "", "", "", "", "", "", "", ""],
                    ["", "", "", "", "", "", "", "", ""],
                    ["", "", "", "", "", "", "", "", ""],
                ]
            }
            shuffledNums = shuffler(nums)
        }
        return boardSolution
    }


    return (

        <SudokuBoardContainer>
            {sudokuBoard.map((sudokuBox, i) => {
                return (

                    <Block key={i} boxarray={sudokuBox} />

                )

            })}

        </SudokuBoardContainer>

    )
}

// function validHandler1(boardArray: any[]) {

//     let hasRepeats

//     //determine if box has any repeates 
//     for (let i = 0; i < 9; i++) {
//         const element = boardArray[i];
//         hasRepeats = element.length !== new Set(element).size;
//         console.log(hasRepeats)
//     }

//     for (const i in boardArray) {
//         for (const e in boardArray[i]) {
//             console.log(boardArray[i][e])

//             let verticleBoard = boardArray[i][e]

//             // hasRepeats = element.length !== new Set(element).size;

//         }
//     }



// }
// function validHandler2(array) {

//     let row1 = [];
//     let row2 = [];
//     let row3 = [];
//     let row4 = [];
//     let row5 = [];
//     let row6 = [];
//     let row7 = [];
//     let row8 = [];
//     let row9 = [];

//     let col1 = [];
//     let col2 = [];
//     let col3 = [];
//     let col4 = [];
//     let col5 = [];
//     let col6 = [];
//     let col7 = [];
//     let col8 = [];
//     let col9 = [];

//     let result = true



//     for (let i = 0; i != 9; i++) {

//         ///checking squares
//         // console.log(array[0], i)
//         hasDuplicates(array[i]) && (result = false)

//         for (let e = 0; e != 9; e++) {

//             /// to check Rows we want to check every row3
//             i < 3 ?
//                 e < 3 ? (row1 = [...row1, array[i][e]])
//                     : e < 6 ? (row2 = [...row2, array[i][e]])
//                         : (row3 = [...row3, array[i][e]])
//                 : i < 6 ?
//                     e < 3 ? (row4 = [...row4, array[i][e]])
//                         : e < 6 ? (row5 = [...row5, array[i][e]])
//                             : (row6 = [...row6, array[i][e]])
//                     :
//                     e < 3 ? (row7 = [...row7, array[i][e]])
//                         : e < 6 ? (row8 = [...row8, array[i][e]])
//                             : (row9 = [...row9, array[i][e]]);

//             ///to check columns it's every thrird
//             i % 3 === 0 ?
//                 e % 3 === 0 ? (col1 = [...col1, array[i][e]])
//                     : e % 3 === 1 ? (col2 = [...col2, array[i][e]])
//                         : (col3 = [...col3, array[i][e]])
//                 : i % 3 === 1 ?
//                     e % 3 === 0 ? (col4 = [...col4, array[i][e]])
//                         : e % 3 === 1 ? (col5 = [...col5, array[i][e]])
//                             : (col6 = [...col6, array[i][e]])
//                     :
//                     e % 3 === 0 ? (col7 = [...col7, array[i][e]])
//                         : e % 3 === 1 ? (col8 = [...col8, array[i][e]])
//                             : (col9 = [...col9, array[i][e]]);

//         }

//     }

//     hasDuplicates(col1) && (result = false)
//     hasDuplicates(col2) && (result = false)
//     hasDuplicates(col3) && (result = false)
//     hasDuplicates(col4) && (result = false)
//     hasDuplicates(col5) && (result = false)
//     hasDuplicates(col6) && (result = false)
//     hasDuplicates(col7) && (result = false)
//     hasDuplicates(col8) && (result = false)
//     hasDuplicates(col9) && (result = false)

//     hasDuplicates(row1) && (result = false)
//     hasDuplicates(row2) && (result = false)
//     hasDuplicates(row3) && (result = false)
//     hasDuplicates(row4) && (result = false)
//     hasDuplicates(row5) && (result = false)
//     hasDuplicates(row6) && (result = false)
//     hasDuplicates(row7) && (result = false)
//     hasDuplicates(row8) && (result = false)
//     hasDuplicates(row9) && (result = false)





//     function hasDuplicates(array) {
//         array = array.filter(string => string != "")
//         return new Set(array).size !== array.length;
//     }
//     //   console.log(result, array)
//     return result
// }
