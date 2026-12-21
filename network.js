import { readdir, readFile } from 'node:fs/promises';


async function getInterfaces() {
    const interfaces = await readdir('/sys/class/net/');
    return interfaces;
}

async function getNetworkStats(interfaceName) {

    const rx_bytes = await readFile(`/sys/class/net/${interfaceName}/statistics/rx_bytes`, 'utf8');

    const tx_bytes = await readFile(`/sys/class/net/${interfaceName}/statistics/tx_bytes`, 'utf8');

    return {
    rx_bytes: Number(rx_bytes.trim()),
    tx_bytes: Number(tx_bytes.trim()),
  };
}

const interfaces = await getInterfaces();

const interface_info = await Promise.all(
  interfaces.map(async (name) => {
    const stats = await getNetworkStats(name);
    return {
    name,
    ...stats, 
    };
  })
);

console.log(interface_info);