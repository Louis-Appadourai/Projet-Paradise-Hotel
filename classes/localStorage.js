class Storage {

    static save(key, value) {
        localStorage.setItem(key, JSON.stringify(value));
    }

    static load(key) {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : [];
    }
}

export default Storage;