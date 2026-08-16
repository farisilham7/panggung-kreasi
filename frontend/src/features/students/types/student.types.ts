export interface Student {

    id: string;

    guardianId?: string;

    guardianName: string;

    name: string;

    nis: string;

    className: string;

    attendance:
        | "Hadir"
        | "Menunggu"
        | "Ditolak";

    createdAt: string;

}