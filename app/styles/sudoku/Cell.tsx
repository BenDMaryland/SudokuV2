'use client'
import React from 'react'
import { SudokuBoardContainer, SudokuBoxContainer, SudokuTile } from "../common"

function Cell({ cellNumber, index }: { cellNumber: number, index: number }) {
    return (
        <SudokuTile>{cellNumber}</SudokuTile>
    )
}

export default Cell