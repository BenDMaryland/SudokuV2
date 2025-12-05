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



    useEffect(() => {

        setSudokuBoard(exampleBoard)

        // console.log(validHandler(exampleBoard2))

        // GENERATE BOARD 
        setSudokuBoard(boardMaker())
        console.log("done")
        // ENSURE VALID 

        // REMOVE SOME 


    }, [])


    function validHandler(boxes: any[][]): boolean {

        function hasDuplicates(values: any[]): boolean {
            const filtered = values.filter(val => val !== 0 && val !== '');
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

        //Check all columns

        for (let col = 0; col < 9; col++) {
            const colValues: number[] = [];
            for (let box = 0; box < 9; box++) {
                const boxCol = Math.floor(col / 3) + (box % 3) * 3;
                const posInBox = (col % 3) + Math.floor(box / 3) * 3;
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

        let boardSolution: any[] = [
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
            if (f > 900000) {
                // Fallback to a known valid board if generation fails
                console.warn("Failed to generate board, using fallback")
                return [
                    [6, 9, 4, 8, 1, 5, 3, 2, 7],
                    [3, 7, 8, 6, 2, 4, 5, 1, 9],
                    [2, 5, 1, 7, 9, 3, 6, 4, 8],
                    [5, 8, 3, 7, 4, 9, 2, 6, 1],
                    [4, 6, 2, 8, 3, 1, 9, 5, 7],
                    [1, 7, 9, 5, 6, 2, 8, 3, 4],
                    [1, 7, 6, 9, 5, 8, 4, 3, 2],
                    [2, 9, 3, 1, 4, 6, 7, 8, 5],
                    [4, 8, 5, 3, 2, 7, 9, 1, 6]
                ]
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
