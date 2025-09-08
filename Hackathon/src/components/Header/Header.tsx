import React, { useState } from 'react'
import "./headeer.scss"
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faFloppyDisk } from '@fortawesome/free-regular-svg-icons'
import { Button, Form } from 'react-bootstrap'
import { faPen, faTrash } from '@fortawesome/free-solid-svg-icons'

export default function Header() {
    const [word, setWord] = useState<string>("");
    const [wordError, setWordError] = useState<string>("");
    const [notes, setNotes] = useState<string[]>([]);

    const changeWord = (e: React.ChangeEvent<HTMLInputElement>) => {
        setWord(e.target.value)
        if (e.target.value.trim() === "") {
            setWordError("Nội dung ghi chú không được để bỏ trống")
        } else {
            setWordError("")
        }
    }

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        if (!wordError && word.trim() !== "") {
            setNotes([...notes, word])
            setWord("")
        }
    }

    const handleDelete = (index: number) => {
        const newNotes = [...notes]
        newNotes.splice(index, 1)
        setNotes(newNotes)
    }

    return (
        <div className='container-header'>
            <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3" controlId="exampleForm.ControlTextarea1">
                    <Form.Label className='header-bar'>
                        <h2>Sticky Node</h2>
                        <Button className='save-button' type="submit" disabled={!wordError || !word}>
                            <FontAwesomeIcon icon={faFloppyDisk} />
                        </Button>
                    </Form.Label>
                    <Form.Control style={{ backgroundColor: '#202020', color: 'white' }} as="textarea" rows={3} value={word} onChange={changeWord} />
                    <p className='error'>{wordError}</p>
                </Form.Group>
            </Form>
            <div className='container'>
                {notes.map((note, index) => (
                    <Form key={index} className='container-footer'>
                        <p>{note}</p>
                        <div className='button-footer'>
                            <Button className='button-footer'><FontAwesomeIcon icon={faPen} /></Button>
                            <Button className='button-footer' onClick={() => handleDelete(index)}>
                                <FontAwesomeIcon icon={faTrash} />
                            </Button>
                        </div>
                    </Form>
                ))}
            </div>
        </div>
    )
}
