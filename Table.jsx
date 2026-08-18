import "./Table.css"
import students from "./DATA.JS"

export default function Table(){

    function checkPass(marks,attendance){
        if(marks>=60 && attendance>=75){
            return 'pass'
        }
        else{
            return 'fail'
        }
    }
    return(
        <>
        <thead>
            Pass or fail
        </thead>
        <table className="Table">
            <tr>
            <th id="th" colSpan={5}> Display student info</th>
            </tr>
            <tr>
                <td>id</td>

                <td>name</td>

                <td>cource</td>

                <td>marks</td>

                <td>attandance</td>

                <td>final status</td>
                
                </tr>

                {
                    students.map((elemnt,key)=>{
                        return (
                            
                            <tr>
                            <td>{elemnt.id}</td>
                            <td>{elemnt.name}</td>
                            <td>{elemnt.course}</td>
                            <td>{elemnt.marks}</td>
                            <td>{elemnt.attandance}</td>
                            <td>{checkPass(elemnt.marks,elemnt.attandance)}</td>
                            </tr>
                            
                    )
                        })
                }
        </table>
        </>
    )
}