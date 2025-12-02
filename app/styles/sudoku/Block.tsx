'use client'
import React from 'react'
import { SudokuBoardContainer, SudokuBoxContainer, SudokuTile } from "../common"
import Cell from './Cell'

function Block({ boxarray }: { boxarray: number[] }) {


    return (
        <SudokuBoxContainer>
            {boxarray.map((cell, i) => {


                return (
                    <Cell key={i} cellNumber={cell} index={i} />
                )
            })}
        </SudokuBoxContainer>
    )
}

export default Block