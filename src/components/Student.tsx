import { useParams } from "react-router-dom"

export default function Student(){

    const {name} = useParams()

    return (
        <>{name}</>
    )
}