import { Chart } from 'chart.js/auto';
import { collection, getDocs, query, where, orderBy } from 'firebase/firestore';
import React, { useEffect, useRef, useState } from 'react';
import { db } from '../../firebase';

const Home = () => {
  const [total, setTotal] = useState(1234);
  const [totalInvoice, setTotalInvoice] = useState(212);
  const [totalMonthCollection, setTotalMonthCollection] = useState(87636);
  const [invoices, setInvoices] = useState([]);

  const chartRef = useRef(null);
  const chartInstance = useRef(null);

  const getData = async () => {
    const q = query(collection(db, "invoice"), where('uid', "==", localStorage.getItem('uid')),orderBy('date','desc'));
    const querySnapshot = await getDocs(q);
    const data = querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    setInvoices(data);
    getOveraAllTotal(data);
    getMonthsTotal(data);
    monthWiseCollection(data);
  };

  const getOveraAllTotal = (invoiceList) => {
    var t = 0;
    invoiceList.forEach(data => {
      t += data.total;
    });
    setTotal(t);
  };

  const getMonthsTotal = (invoiceList) => {
  let mt = 0;
  const now = new Date();
  const currentMonth = now.getMonth();
  const currentYear = now.getFullYear();

  invoiceList.forEach(data => {
    const date = new Date(data.date.seconds * 1000);
    if (date.getMonth() === currentMonth && date.getFullYear() === currentYear) {
      mt += data.total;
    }
  });

  setTotalMonthCollection(mt);
};


  const monthWiseCollection = (data) => {
    const chartData = {
      January: 0, February: 0, March: 0, April: 0, May: 0, June: 0,
      July: 0, August: 0, September: 0, October: 0, November: 0, December: 0
    };

    data.forEach(d => {
      const date = new Date(d.date.seconds * 1000);
      if (date.getFullYear() === new Date().getFullYear()) {
        const month = date.toLocaleString('default', { month: 'long' });
        chartData[month] += d.total;
      }
    });

    createChart(chartData);
  };

  const createChart = (chartData) => {
    const ctx = chartRef.current.getContext("2d");

    // Destroy old chart if exists
    if (chartInstance.current) {
      chartInstance.current.destroy();
    }

    chartInstance.current = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: Object.keys(chartData),
        datasets: [
          {
            label: 'Monthly Collection',
            data: Object.values(chartData),
            backgroundColor: 'rgba(54, 162, 235, 0.5)',
            borderColor: 'rgba(54, 162, 235, 1)',
            borderWidth: 1,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          y: { beginAtZero: true },
        },
      },
    });
  };

  // ✅ Proper useEffect placement (outside createChart)
  useEffect(() => {
    getData();
    return () => {
      if (chartInstance.current) {
        chartInstance.current.destroy();
      }
    };
  }, []);

  return (
    <div>
      <div className="home-first-row">
        <div className="home-box box-1">
          <h1 className='box-header'>₹{total}</h1>
          <p className='box-title'>Overall</p>
        </div>
        <div className="home-box box-2">
          <h1 className='box-header'>{invoices.length}</h1>
          <p className='box-title'>Invoice</p>
        </div>
        <div className="home-box box-3">
          <h1 className='box-header'>₹{totalMonthCollection}</h1>
          <p className='box-title'>This Month</p>
        </div>
      </div>

      <div className="home-second-box">
        <div className="chart-box" style={{ height: '400px' }}>
          {/* ✅ Use ref instead of id */}
          <canvas ref={chartRef}></canvas>
        </div>
        <div className="recent-invoice-list">
           <h1>Recent Invoice List</h1>
          {invoices.slice(0, 5).map((inv) => {
            const date = new Date(inv.date.seconds * 1000).toLocaleDateString();
            return (
              <div key={inv.id} className="recent-invoice-item">
                <p>{inv.to || 'Unnamed Customer'}</p>
                <p>{date}</p>
                <p>₹{inv.total}</p>
              </div>
            );
          })}
          {invoices.length === 0 && <p>No invoices found.</p>}
        </div>
      </div>
    </div>
  );
};

export default Home;
