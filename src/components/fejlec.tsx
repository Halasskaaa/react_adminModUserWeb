type FejlecProps = {
    setMenu: (menu: string) => void;
}

export default function Fejlec(props: FejlecProps) {
    return (
        <>
            <div className="row">
                <div className="col-sm-12 mb-3">
                    <div className="mt-2 mb-1 p-5 bg-info text-white rounded">
                        <h1>User web</h1>
                        <p className="mb-0">User-Mod-Admin gyakorló</p>
                    </div>
                </div>
            </div>

            <nav className="d-flex justify-content-center gap-2 my-4">
                <button className="btn btn-secondary" onClick={() => props.setMenu("index")}>User</button>
                <button className="btn btn-secondary" onClick={() => props.setMenu("moderator")}>Moderator</button>
                <button className="btn btn-secondary" onClick={() => props.setMenu("admin")}>Admin</button>
            </nav>
        </>
    )
}